const GAP = 13;
const BEND = GAP * 0.414; // keeps neighbouring lines parallel around a 45 degree bend

// A bundle of parallel lines. moves: [sideways, down] steps from the start.
const bundles = [
  { start: [760, -10], lines: 9, every: 3, moves: [[0, 190], [120, 120], [0, 260], [-90, 90], [0, 460]] },
  { start: [1040, -10], lines: 8, every: 3, moves: [[0, 330], [-110, 110], [0, 280], [130, 130], [0, 400]] },
  { start: [90, 1010], lines: 8, every: 3, moves: [[0, -50], [70, -70]] },
  { start: [420, 1010], lines: 7, every: 2, moves: [[0, -46], [64, -64]] },
];

const traces = bundles.flatMap(({ start, lines, every, moves }) => {
  const turn = Math.sign(moves.find(([dx]) => dx !== 0)[0]);
  return Array.from({ length: lines }, (_, line) => {
    let x = start[0] + line * GAP;
    let y = start[1];
    let d = `M${x} ${y}`;
    moves.forEach(([dx, dy], i) => {
      x += dx;
      y += dy - (i === 0 ? line * BEND * turn : 0);
      d += `L${x.toFixed(0)} ${y.toFixed(0)}`;
    });
    return { d, carriesSignal: line % every === 0 };
  });
});
const signals = traces.filter((trace) => trace.carriesSignal);

const plates = [
  [1130, 150, 92], [1276, 236, 92], [1130, 322, 92], [960, 74, 40], [1010, 420, 26], [40, 990, 64], [330, 985, 24],
];
const studs = [[1130, 322], [960, 74], [1276, 236], [330, 985]];

const hexagon = (cx, cy, r) =>
  [0, 60, 120, 180, 240, 300]
    .map((angle) => (angle * Math.PI) / 180)
    .map((a) => `${(cx + r * Math.cos(a)).toFixed(0)},${(cy + r * Math.sin(a)).toFixed(0)}`)
    .join(' ');

// About me: a circuit board with signals travelling along its lines.
export default function Circuit() {
  return (
    <svg
      className="backdrop circuit"
      viewBox="0 0 1360 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="circuit-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3A2A2A" />
          <stop offset="1" stopColor="#1E1515" />
        </linearGradient>
      </defs>
      <path
        d={traces.map((trace) => trace.d).join('')}
        fill="none"
        stroke="#3A2727"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {signals.map(({ d }, i) => (
        <path
          key={d}
          className="signal"
          d={d}
          pathLength="100"
          fill="none"
          stroke="#F2646E"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ animationDuration: `${7 + ((i * 3) % 6)}s`, animationDelay: `-${(i * 2.3) % 9}s` }}
        />
      ))}
      {plates.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <polygon points={hexagon(x, y + 12, r)} fill="#0E0909" />
          <polygon points={hexagon(x, y, r)} fill="url(#circuit-plate)" stroke="#4A3434" />
        </g>
      ))}
      {studs.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#F0B8A0" />
      ))}
    </svg>
  );
}
