// Regenerates app/components/us-map-data.ts (US state paths + projected school points).
// Run this only when the school list changes. The map tools are not project dependencies:
//   mkdir /tmp/mapdeps && cd /tmp/mapdeps && npm init -y && \
//     npm i us-atlas@3.0.1 topojson-client@3.1.0 topojson-simplify@3.0.3 d3-geo@3.1.1
//   node scripts/gen-us-map.mjs /tmp/mapdeps app/components/us-map-data.ts
// Then update LABELS in app/components/UniversityMap.tsx for any new school.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const [, , depsDir, outFile] = process.argv;
const require = createRequire(depsDir + "/package.json");
const topo = require("us-atlas/states-10m.json");
const { feature, mesh } = require("topojson-client");
const { presimplify, simplify, quantile } = require("topojson-simplify");
const d3 = require("d3-geo");

const EXCLUDE = new Set(["02", "15", "72", "60", "66", "69", "78"]); // AK, HI, territories
const W = 960, H = 600;

let t = presimplify(topo);
t = simplify(t, quantile(t, 0.12));
t.objects.states.geometries = t.objects.states.geometries.filter((g) => !EXCLUDE.has(g.id));

const states = feature(t, t.objects.states);
const projection = d3.geoAlbers().fitExtent([[10, 10], [W - 10, H - 10]], states);
const path = d3.geoPath(projection).digits(1);

const out = states.features.map((f) => ({ id: f.id, name: f.properties.name, d: path(f) }));
const border = path(mesh(t, t.objects.states, (a, b) => a !== b));
const outline = path(mesh(t, t.objects.states, (a, b) => a === b));

const SCHOOLS = [
  { name: "UIC", lat: 41.8708, lng: -87.6505 },
  { name: "Highline College", lat: 47.3896, lng: -122.3055 },
  { name: "Seattle University", lat: 47.6101, lng: -122.318 },
  { name: "UNT", lat: 33.2109, lng: -97.1467 },
  { name: "FIU", lat: 25.7564, lng: -80.3776 },
  { name: "USC", lat: 33.996, lng: -81.0261 },
  { name: "Xavier University", lat: 39.1487, lng: -84.478 },
  { name: "CATS Academy Boston", lat: 42.2074, lng: -71.0026 },
];
const pts = SCHOOLS.map((s) => {
  const [x, y] = projection([s.lng, s.lat]);
  return { ...s, x: +x.toFixed(1), y: +y.toFixed(1) };
});

const ts = `// Generated from us-atlas (states-10m, public domain US Census data), Albers projection.
// Contiguous US only. Do not edit by hand.
export const MAP_WIDTH = ${W};
export const MAP_HEIGHT = ${H};

export const US_STATES: { id: string; name: string; d: string }[] = ${JSON.stringify(out)};

export const STATE_BORDERS = ${JSON.stringify(border)};
export const NATION_OUTLINE = ${JSON.stringify(outline)};

// School coordinates projected into the ${W}x${H} viewBox
export const SCHOOL_POINTS = ${JSON.stringify(pts, null, 2)};
`;
writeFileSync(outFile, ts);
console.log("states", out.length, "bytes", ts.length);
console.log(pts.map((p) => `${p.name}: ${p.x},${p.y}`).join("\n"));
