/*
 * Export posts from a Facebook page to data.json.
 *
 * How to use:
 *   1. Open the page in Chrome while logged in, e.g. https://www.facebook.com/dayIELTS
 *      (logged out, Facebook shows a login wall after a few posts and stops loading).
 *   2. Open DevTools (Cmd+Option+J), paste this whole file into the Console and press Enter.
 *      (Chrome may ask you to type "allow pasting" first.)
 *   3. Leave the tab in front while it scrolls. When it finishes, data.json is downloaded.
 *      Move it to content/raw_posts/data.json, then run:
 *        node scripts/fb-download-images.mjs
 *      right away — Facebook image links expire after a few days.
 *
 * Output: [{ id, content, images, url, time }], newest first. `time` is ISO when known.
 * Only the newest posts: run  window.__fbLimit = 12  first, then paste this file. It stops
 * after 12 posts and downloads data-new.json; merge it with
 *   node scripts/fb-merge-posts.mjs ~/Downloads/data-new.json
 * One post the feed skips: open the post itself, run  window.__fbSingle = true  first,
 * then paste this file. It downloads data-single.json without scrolling.
 * Stop early: run  window.__fbStop = true  in the Console; it still downloads what it has.
 * Download what it has so far without stopping: run  window.__fbData()
 *
 * Data comes from two places, merged per post:
 *   - Facebook's own GraphQL responses (and the JSON embedded in the page for the first
 *     batch): full text, exact timestamp, full-size images.
 *   - The rendered DOM, as a fallback when the JSON shape changes.
 */
(async () => {
  const MAX_SCROLLS = 500; // raise for very old pages
  const IDLE_ROUNDS = 20; // stop after this many scrolls with no new posts and no new height
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const posts = new Map(); // key -> { id, content, images, url, time }
  const LIMIT = Number(window.__fbLimit) || 0; // 0 = whole feed
  // Single post: open the post's own page, set window.__fbSingle = true, paste. No scrolling.
  const SINGLE = !!window.__fbSingle;
  const FILE = SINGLE ? "data-single.json" : LIMIT ? "data-new.json" : "data.json";
  window.__fbStop = false;

  // ---------- helpers ----------

  const cleanUrl = (raw) => {
    try {
      const u = new URL(raw, location.origin);
      for (const k of [...u.searchParams.keys()])
        if (!["story_fbid", "id", "fbid", "v"].includes(k)) u.searchParams.delete(k);
      return u.toString();
    } catch {
      return raw || "";
    }
  };

  // Same photo comes in several sizes; the file name identifies it.
  const imageKey = (uri) => {
    try {
      return new URL(uri).pathname.split("/").pop();
    } catch {
      return uri;
    }
  };

  const keyOf = (p) => p.id || p.url || p.content.slice(0, 120) || p.images[0];

  const findExisting = (p) => {
    if (p.id && posts.has(p.id)) return p.id;
    for (const [k, v] of posts) {
      if (p.id && v.id === p.id) return k;
      // Two different post ids are two different posts, even with the same opening text
      // (template posts like "Du học EBS cùng ThS. Ms Hương… kính chúc").
      if (p.id && v.id) continue;
      if (p.url && v.url === p.url) return k;
      // A DOM entry (no id) vs a JSON entry: URLs can differ (/posts/pfbid… vs
      // /photo/?fbid=…), so match on the text — the full text, not just its opening.
      const a = p.content.replace(/\s+/g, " ").trim();
      const b = v.content.replace(/\s+/g, " ").trim();
      if (a.length >= 30 && b.length >= 30 && (a.startsWith(b) || b.startsWith(a))) return k;
    }
    return null;
  };

  // Everything seen, before merging or filtering — saved as data-debug.json in limited runs.
  const debugLog = new Map();
  const logSeen = (p, src) => {
    const k = `${src}|${p.id || p.url || p.content.slice(0, 80)}`;
    debugLog.set(k, { src, id: p.id, url: p.url, time: p.time, text: p.content.slice(0, 120), images: p.images.length });
  };

  const merge = (p, fromJson) => {
    logSeen(p, fromJson ? "json" : "dom");
    if (!p.content && !p.images.length) return;
    const k = findExisting(p);
    if (!k) {
      posts.set(keyOf(p), { ...p, _json: fromJson });
      return;
    }
    const prev = posts.get(k);
    const next = { ...prev };
    next.id ||= p.id;
    next.url ||= p.url;
    if (p.content.length > prev.content.length) next.content = p.content;
    // JSON images are full size; DOM images are thumbnails. Prefer JSON.
    if (fromJson && p.images.length && !prev._json) next.images = p.images;
    else if (p.images.length > prev.images.length && fromJson === prev._json) next.images = p.images;
    // ISO time from JSON beats the "3 ngày" label from the DOM.
    if (p.time && (!prev.time || fromJson)) next.time = p.time;
    next._json = prev._json || fromJson;
    posts.delete(k);
    posts.set(keyOf(next), next);
  };

  // ---------- JSON (GraphQL + embedded) ----------

  const IMG_KEYS = new Set([
    "photo_image",
    "image",
    "viewer_image",
    "large_share_image",
    "full_image",
    "photo",
  ]);
  const SKIP_KEYS = new Set([
    "feedback",
    "comet_ufi_summary_and_actions_renderer",
    "actors",
    "owning_profile",
    "profile_picture",
    "profilePicture",
    "comments",
    "top_level_comments",
  ]);

  // Collect text, time, url and images from one story, without walking into
  // comments, the author's avatar, or a different (shared/attached) story.
  const readStory = (story) => {
    const out = { id: String(story.post_id), content: "", images: [], url: "", time: "" };
    const imgs = new Map(); // file name -> { uri, w }
    const seen = new Set();
    const visit = (o, parentKey) => {
      if (!o || typeof o !== "object" || seen.has(o)) return;
      seen.add(o);
      if (Array.isArray(o)) {
        for (const x of o) visit(x, parentKey);
        return;
      }
      if (o.__typename === "Comment") return;
      if (o !== story && o.post_id && String(o.post_id) !== out.id) return;

      if (!out.content && o.message && typeof o.message.text === "string")
        out.content = o.message.text.trim();
      if (!out.time && typeof o.creation_time === "number")
        out.time = new Date(o.creation_time * 1000).toISOString();
      for (const k of ["url", "permalink_url", "wwwURL"]) {
        const v = o[k];
        if (
          !out.url &&
          typeof v === "string" &&
          /facebook\.com\/.*(\/posts\/|\/permalink|story_fbid|\/photos?\/|\/videos\/|\/reel\/|photo\.php)/.test(v)
        )
          out.url = cleanUrl(v);
      }
      if (IMG_KEYS.has(parentKey) && typeof o.uri === "string" && /fbcdn|scontent/.test(o.uri)) {
        const w = o.width || 0;
        if (!w || w >= 200) {
          const key = imageKey(o.uri);
          const prev = imgs.get(key);
          if (!prev || w > prev.w) imgs.set(key, { uri: o.uri, w });
        }
      }
      for (const [k, v] of Object.entries(o)) if (!SKIP_KEYS.has(k)) visit(v, k);
    };
    visit(story, "");
    out.images = [...imgs.values()].map((x) => x.uri);
    return out;
  };

  // Find top-level stories (objects with post_id not inside another story).
  const scanJson = (root) => {
    const seen = new Set();
    const walk = (o) => {
      if (!o || typeof o !== "object" || seen.has(o)) return;
      seen.add(o);
      if (!Array.isArray(o) && o.post_id && (o.__typename === "Story" || o.comet_sections)) {
        merge(readStory(o), true);
        return;
      }
      for (const v of Array.isArray(o) ? o : Object.values(o)) walk(v);
    };
    walk(root);
  };

  const scanText = (text) => {
    if (!text || !text.includes("post_id")) return;
    text = text.replace(/^for \(;;\);/, "");
    for (const line of text.split("\n")) {
      if (!line.trim()) continue;
      try {
        scanJson(JSON.parse(line));
      } catch {}
    }
  };

  // Hook network before scrolling so every new batch is captured.
  if (!window.__fbHooked) {
    window.__fbHooked = true;
    const isGraphql = (u) => /\/api\/graphql/.test(String(u));
    const XO = XMLHttpRequest.prototype.open;
    const XS = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (m, u, ...rest) {
      this.__fbUrl = u;
      return XO.call(this, m, u, ...rest);
    };
    XMLHttpRequest.prototype.send = function (...args) {
      if (isGraphql(this.__fbUrl))
        this.addEventListener("load", () => {
          try {
            window.__fbScan?.(this.responseText);
          } catch {}
        });
      return XS.apply(this, args);
    };
    const F = window.fetch;
    window.fetch = async function (input, init) {
      const res = await F.call(this, input, init);
      const u = typeof input === "string" ? input : input?.url;
      if (isGraphql(u))
        res
          .clone()
          .text()
          .then((t) => window.__fbScan?.(t))
          .catch(() => {});
      return res;
    };
  }
  window.__fbScan = scanText;

  // First batch is embedded in the page HTML.
  for (const s of document.querySelectorAll('script[type="application/json"]')) scanText(s.textContent);
  console.log(`[fb-export] embedded JSON: ${posts.size} posts`);

  // ---------- DOM fallback ----------

  const topLevelPosts = () => {
    const byPos = [...document.querySelectorAll("div[aria-posinset]")];
    if (byPos.length) return byPos;
    // Fallback: articles that are not nested in another article (nested ones are comments).
    return [...document.querySelectorAll('[role="article"]')].filter(
      (a) => !a.parentElement?.closest('[role="article"]'),
    );
  };

  const expandSeeMore = async () => {
    const buttons = [...document.querySelectorAll('div[role="button"]')].filter((b) =>
      /^(Xem thêm|See more)$/i.test(b.textContent.trim()),
    );
    for (const b of buttons) {
      try {
        b.click();
      } catch {}
    }
    if (buttons.length) await sleep(600);
  };

  const postText = (el) => {
    const msg =
      el.querySelector('[data-ad-rendering-role="story_message"]') ||
      el.querySelector('[data-ad-comet-preview="message"]') ||
      el.querySelector('[data-ad-preview="message"]');
    if (msg) return msg.innerText.trim();
    // Photo-only posts sometimes keep the caption in a div[dir="auto"].
    const blocks = [...el.querySelectorAll('div[dir="auto"]')]
      .map((d) => d.innerText.trim())
      .filter((t) => t.length > 20);
    return blocks.sort((a, b) => b.length - a.length)[0] || "";
  };

  const postImages = (el) => {
    const urls = [...el.querySelectorAll("img")]
      .filter((img) => /scontent|fbcdn/.test(img.src))
      // Skip avatars, reaction icons and emoji.
      .filter((img) => (img.naturalWidth || img.width) >= 200)
      .map((img) => img.src);
    return [...new Set(urls)];
  };

  const postLink = (el) => {
    const a = [...el.querySelectorAll("a[href]")].find((a) =>
      /\/posts\/|\/photos\/|\/videos\/|\/reel\/|story_fbid|\/permalink\//.test(a.href),
    );
    if (!a) return { url: "", time: "" };
    // The timestamp link's label is usually the post date ("3 ngày", "20 tháng 11 lúc 10:00").
    const time = (a.getAttribute("aria-label") || a.innerText || "").trim();
    return { url: cleanUrl(a.href), time };
  };

  const collectDom = () => {
    for (const el of topLevelPosts()) {
      const content = postText(el);
      const images = postImages(el);
      const { url, time } = postLink(el);
      // No post link means it is not a feed post (chat bubbles, widgets…).
      if (!url) continue;
      merge({ id: "", content, images, url, time }, false);
    }
  };

  // ---------- output ----------

  // The page's JSON also carries stories from other profiles (feed previews etc.).
  const pageHandle = location.pathname.split("/")[1]?.toLowerCase() || "";
  const isThisPage = (p) => {
    // Posts read from the rendered feed are this page's, whatever their link points to
    // (a photo in a tagged page's album, a shared post…). Only JSON carries strangers.
    if (!p._json) return true;
    if (!p.url || !pageHandle) return true;
    try {
      const u = new URL(p.url);
      const first = u.pathname.split("/")[1]?.toLowerCase();
      // /photo/?fbid=…, /watch, /reel/… carry no handle; keep them.
      return first === pageHandle || ["photo", "photo.php", "watch", "reel", "permalink.php"].includes(first);
    } catch {
      return true;
    }
  };

  const result = () =>
    [...posts.values()]
      .filter(isThisPage)
      .map((p) => {
        const out = { ...p };
        delete out._json;
        return out;
      })
      .sort((a, b) => {
        const ta = Date.parse(a.time) || 0;
        const tb = Date.parse(b.time) || 0;
        return tb - ta;
      });

  const save = (obj, name) => {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
  };

  const download = () => {
    let data = result();
    if (LIMIT) data = data.slice(0, LIMIT);
    save(data, FILE);
    if (LIMIT || SINGLE)
      setTimeout(
        () =>
          save(
            {
              seen: [...debugLog.values()],
              kept: [...posts.values()].map((p) => ({
                id: p.id,
                url: p.url,
                time: p.time,
                fromJson: p._json,
                thisPage: isThisPage(p),
                text: p.content.slice(0, 80),
              })),
            },
            "data-debug.json",
          ),
        800,
      );
    console.log(`[fb-export] downloaded ${data.length} posts → ${FILE}`);
    return data.length;
  };
  window.__fbData = download;

  const loginWall = () =>
    [...document.querySelectorAll('[role="dialog"]')].some((d) =>
      /Log in|Đăng nhập/i.test(d.innerText),
    );

  // ---------- scroll loop ----------

  // Scroll in steps like a person does; jumping straight to the bottom often
  // skips the element Facebook watches to load the next batch.
  const scrollDown = async () => {
    const last = topLevelPosts().at(-1);
    last?.scrollIntoView({ block: "end" });
    await sleep(400);
    for (let s = 0; s < 4; s++) {
      window.scrollBy(0, window.innerHeight * 0.8);
      await sleep(350);
    }
    // Nudge back up and down; this re-fires the observer when the feed is stuck.
    window.scrollBy(0, -window.innerHeight);
    await sleep(300);
    window.scrollBy(0, window.innerHeight * 2);
  };

  let idle = 0;
  let warned = false;
  // A few extra posts past LIMIT, so pinned or late-loading ones still sort into place.
  const enough = () => LIMIT && result().length >= LIMIT + 3;
  if (SINGLE) {
    // Let the post render, then read it once.
    await sleep(2000);
    await expandSeeMore();
  }
  for (let i = 0; !SINGLE && i < MAX_SCROLLS && idle < IDLE_ROUNDS && !window.__fbStop && !enough(); i++) {
    await expandSeeMore();
    const before = posts.size;
    const heightBefore = document.documentElement.scrollHeight;
    collectDom();
    await scrollDown();
    await sleep(2500 + Math.random() * 1500);
    collectDom();
    const grew =
      posts.size > before || document.documentElement.scrollHeight > heightBefore;
    idle = grew ? 0 : idle + 1;
    if (!warned && loginWall()) {
      warned = true;
      console.warn("[fb-export] Login popup detected — log in for the full feed.");
    }
    console.log(
      `[fb-export] scroll ${i + 1}: ${posts.size} posts` +
        ` (on page: ${topLevelPosts().length}, idle: ${idle}/${IDLE_ROUNDS})`,
    );
  }
  await expandSeeMore();
  collectDom();
  const n = download();
  const all = [...posts.values()];
  const domOnly = all.filter((p) => !p._json);
  const other = all.filter((p) => !isThisPage(p));
  console.log(
    `[fb-export] done: ${n} posts (from JSON: ${all.length - domOnly.length},` +
      ` DOM only: ${domOnly.length}, other profiles dropped: ${other.length})`,
  );
  if (domOnly.length)
    console.table(domOnly.map((p) => ({ time: p.time, url: p.url, text: p.content.slice(0, 50) })));
})();
