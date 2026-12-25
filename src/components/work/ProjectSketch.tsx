import type { Project } from "@/data/data";

const line = "fill-zinc-200 dark:fill-zinc-800";
const paper = "fill-white stroke-zinc-300 dark:fill-zinc-950 dark:stroke-zinc-700";
const highlight = "fill-sky-200 dark:fill-sky-900";
const label = "fill-zinc-700 text-[11px] dark:fill-zinc-300";

function DocumentQaSketch() {
  const widths = [92, 104, 80, 98, 104, 70, 96, 88];

  return (
    <>
      <rect x="40" y="34" width="136" height="172" rx="4" className={paper} />
      {widths.map((width, i) => (
        <rect
          key={i}
          x="56"
          y={54 + i * 16}
          width={width}
          height="6"
          rx="3"
          className={i === 3 || i === 4 ? "fill-sky-400" : line}
        />
      ))}
      <text x="108" y="197" textAnchor="middle" className={label}>
        12
      </text>

      <path
        d="M168 108 C 190 108, 188 146, 206 146"
        fill="none"
        strokeWidth="1.5"
        className="stroke-sky-500"
      />

      <rect x="222" y="48" width="138" height="34" rx="8" className={line} />
      <text x="234" y="69" className={label}>
        What is the notice?
      </text>

      <rect x="206" y="100" width="154" height="92" rx="8" className={paper} />
      <text x="220" y="124" className={label}>
        30 days, in writing.
      </text>
      <rect x="220" y="138" width="56" height="20" rx="4" className={highlight} />
      <text x="230" y="152" className={label}>
        Page 12
      </text>
      <rect x="220" y="170" width="98" height="6" rx="3" className={line} />
    </>
  );
}

function VoiceAgentSketch() {
  const bars = [14, 30, 52, 26, 66, 88, 48, 72, 36, 58, 24, 40, 16];

  return (
    <>
      {bars.map((height, i) => (
        <rect
          key={i}
          x={40 + i * 11}
          y={120 - height / 2}
          width="5"
          height={height}
          rx="2.5"
          className="fill-sky-400"
        />
      ))}

      <rect x="206" y="40" width="154" height="66" rx="8" className={paper} />
      <text x="220" y="63" className={label}>
        Remembers
      </text>
      <rect x="220" y="74" width="112" height="6" rx="3" className={line} />
      <rect x="220" y="88" width="84" height="6" rx="3" className={line} />

      <rect x="206" y="122" width="154" height="78" rx="8" className={paper} />
      <text x="220" y="146" className={label}>
        Run this command?
      </text>
      <rect x="220" y="160" width="50" height="24" rx="5" className={highlight} />
      <text x="245" y="176" textAnchor="middle" className={label}>
        Allow
      </text>
      <rect x="278" y="160" width="50" height="24" rx="5" className={line} />
      <text x="303" y="176" textAnchor="middle" className={label}>
        Stop
      </text>
    </>
  );
}

export default function ProjectSketch({
  sketch,
}: {
  sketch: NonNullable<Project["sketch"]>;
}) {
  return (
    <svg
      viewBox="0 0 400 240"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      {sketch === "document-qa" ? <DocumentQaSketch /> : <VoiceAgentSketch />}
    </svg>
  );
}
