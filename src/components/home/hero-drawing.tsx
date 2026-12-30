import type { CSSProperties } from "react";

/**
 * Hero visual: an exploded axonometric drawing of a software system, from interface down to
 * hardware, with one teal line following a request through every layer.
 */
type Point = [x: number, y: number, z: number];

const SIZE = 6;
const UNIT = 34;
const LAYER_GAP = 3.35;

/** Isometric projection of model space to drawing space. */
function project([x, y, z]: Point): string {
  const px = 250 + (x - y) * UNIT * 0.866;
  const py = 440 + (x + y - SIZE) * UNIT * 0.5 - z * UNIT;
  return `${px.toFixed(1)} ${py.toFixed(1)}`;
}

const line = (...points: Point[]) => `M${points.map(project).join("L")}`;
const face = (...points: Point[]) => `${line(...points)}Z`;

const plane = (z: number) => face([0, 0, z], [SIZE, 0, z], [SIZE, SIZE, z], [0, SIZE, z]);

type Box = { x: number; y: number; w: number; d: number; h: number };

function BoxShape({ box: { x, y, w, d, h }, z }: { box: Box; z: number }) {
  const top = z + h;
  const faces = [
    face([x, y, top], [x + w, y, top], [x + w, y + d, top], [x, y + d, top]),
    face([x, y + d, z], [x + w, y + d, z], [x + w, y + d, top], [x, y + d, top]),
    face([x + w, y, z], [x + w, y + d, z], [x + w, y + d, top], [x + w, y, top]),
  ];
  return faces.map((d) => <path key={d} d={d} className="fill-background" />);
}

const layers: { name: string; boxes: Box[]; rules: number[] }[] = [
  {
    name: "Hardware",
    boxes: [0.5, 1.8, 3.1, 4.4].map((x) => ({ x, y: 0.6, w: 0.9, d: 4.8, h: 0.25 })),
    rules: [],
  },
  { name: "Runtime", boxes: [], rules: [1, 2, 3, 4, 5] },
  {
    name: "Services",
    boxes: [
      { x: 0.7, y: 0.7, w: 1.8, d: 1.8, h: 0.9 },
      { x: 3.5, y: 0.7, w: 1.8, d: 1.8, h: 0.55 },
      { x: 0.7, y: 3.5, w: 1.8, d: 1.8, h: 0.55 },
    ],
    rules: [],
  },
  { name: "Interface", boxes: [{ x: 0.7, y: 0.7, w: 4.6, d: 1, h: 0.12 }], rules: [] },
];

/** The request enters at the interface and turns once on every layer. */
const route = (() => {
  const z = (layer: number) => layer * LAYER_GAP;
  return line(
    [4.5, 3, z(3)],
    [4.5, 4.5, z(3)],
    [4.5, 4.5, z(2)],
    [4.5, 3, z(2)],
    [3, 3, z(2)],
    [3, 3, z(1)],
    [3, 5, z(1)],
    [5, 5, z(1)],
    [5, 5, z(0)],
  );
})();

export function HeroDrawing({ className }: { className?: string }) {
  return (
    <svg
      viewBox="50 -20 510 575"
      fill="none"
      role="img"
      aria-label="Line drawing of a software system in four stacked layers: interface, services, runtime and hardware. One teal line follows a request down through all of them."
      className={className}
    >
      {layers.map((layer, index) => {
        const z = index * LAYER_GAP;
        const delay = (layers.length - 1 - index) * 130;
        const [labelX, labelY] = project([SIZE, 0, z]).split(" ").map(Number) as [
          number,
          number,
        ];
        return (
          <g key={layer.name} style={{ "--delay": `${delay}ms` } as CSSProperties}>
            {index > 0 && (
              <path
                d={[
                  line([0, SIZE, z - LAYER_GAP], [0, SIZE, z]),
                  line([SIZE, SIZE, z - LAYER_GAP], [SIZE, SIZE, z]),
                  line([SIZE, 0, z - LAYER_GAP], [SIZE, 0, z]),
                ].join("")}
                className="appear stroke-line-strong/50"
                strokeDasharray="2 5"
              />
            )}
            <path d={plane(z)} className="appear fill-surface/90" />
            <path d={plane(z)} pathLength={1} className="draw stroke-line-strong" />
            <g className="appear stroke-line-strong/60">
              {layer.rules.map((r) => (
                <path
                  key={r}
                  d={line([r, 0, z], [r, SIZE, z]) + line([0, r, z], [SIZE, r, z])}
                  className="stroke-line-strong/35"
                />
              ))}
              {layer.boxes.map((box) => (
                <BoxShape key={`${box.x}-${box.y}`} box={box} z={z} />
              ))}
            </g>
            <g className="appear">
              <path d={`M${labelX + 6} ${labelY}h18`} className="stroke-line-strong" />
              <text
                x={labelX + 30}
                y={labelY + 4.5}
                className="fill-muted font-mono text-[13px]"
              >
                {layer.name}
              </text>
            </g>
          </g>
        );
      })}
      <path
        d={route}
        pathLength={1}
        strokeWidth={3}
        strokeLinejoin="round"
        className="draw stroke-accent dark:stroke-accent-text"
        style={{ "--delay": "500ms", animationDuration: "1600ms" } as CSSProperties}
      />
    </svg>
  );
}
