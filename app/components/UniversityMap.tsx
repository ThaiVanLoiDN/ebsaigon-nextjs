import {
  MAP_HEIGHT,
  MAP_WIDTH,
  NATION_OUTLINE,
  SCHOOL_POINTS,
  STATE_BORDERS,
  US_STATES,
} from "./us-map-data";

// FIPS codes of states that have a partner school
const PARTNER_STATES = new Set(["53", "17", "48", "12", "45", "39", "25"]);

// Where each label sits relative to its marker, so nearby labels don't collide
type Label = { dx: number; dy: number; anchor: "start" | "middle" | "end" };
const LABELS: Record<string, Label> = {
  "Seattle University": { dx: 0, dy: -16, anchor: "middle" },
  "Highline College": { dx: 0, dy: 26, anchor: "middle" },
  UIC: { dx: -14, dy: 5, anchor: "end" },
  "Xavier University": { dx: 0, dy: 26, anchor: "middle" },
  "CATS Academy Boston": { dx: -14, dy: 22, anchor: "end" },
  UNT: { dx: 0, dy: 26, anchor: "middle" },
  USC: { dx: 14, dy: 5, anchor: "start" },
  FIU: { dx: -14, dy: 5, anchor: "end" },
};

export default function UniversityMap() {
  return (
    <div className="flex h-full min-h-[300px] items-center justify-center rounded-xl bg-white p-3 shadow-sm sm:p-5 lg:min-h-[420px]">
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        role="img"
        aria-label="Bản đồ các trường đại học liên kết với EBS tại Mỹ"
        className="h-auto w-full"
      >
        <g>
          {US_STATES.map((s) => (
            <path
              key={s.id}
              d={s.d}
              className={
                PARTNER_STATES.has(s.id)
                  ? "fill-accent/15 transition-colors hover:fill-accent/25"
                  : "fill-[#e8edf4] transition-colors hover:fill-[#dbe3ee]"
              }
            >
              <title>{s.name}</title>
            </path>
          ))}
        </g>
        <path
          d={STATE_BORDERS}
          fill="none"
          stroke="#fff"
          strokeWidth={1.2}
          strokeLinejoin="round"
          pointerEvents="none"
        />
        <path
          d={NATION_OUTLINE}
          fill="none"
          stroke="#c5d0de"
          strokeWidth={1.2}
          strokeLinejoin="round"
          pointerEvents="none"
        />

        {SCHOOL_POINTS.map((p, i) => (
          <g key={p.name} className="group">
            <title>{p.name}</title>
            <circle
              cx={p.x}
              cy={p.y}
              r={9}
              className="origin-center animate-ping fill-accent/40 [transform-box:fill-box]"
              style={{ animationDuration: "2.4s", animationDelay: `${i * 0.3}s` }}
            />
            <circle
              cx={p.x}
              cy={p.y}
              r={7}
              strokeWidth={2.5}
              className="origin-center fill-accent stroke-white transition-transform duration-300 [transform-box:fill-box] group-hover:scale-125"
            />
          </g>
        ))}

        {/* Labels are too small to read on narrow screens; the list beside the map covers that */}
        <g
          className="pointer-events-none max-md:hidden"
          fontSize={15}
          fontWeight={600}
        >
          {SCHOOL_POINTS.map((p) => {
            const l = LABELS[p.name];
            return (
              <text
                key={p.name}
                x={p.x + l.dx}
                y={p.y + l.dy}
                textAnchor={l.anchor}
                className="fill-heading stroke-white font-sans [paint-order:stroke]"
                strokeWidth={4}
                strokeLinejoin="round"
              >
                {p.name}
              </text>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
