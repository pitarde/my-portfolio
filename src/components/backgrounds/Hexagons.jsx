// Opening: a hexagon network with light running along a few of its lines.
const runs = [
  { points: [[52, 390], [52, 330], [104, 300], [104, 240]], delay: 0 },
  { points: [[468, 690], [468, 750], [416, 780], [416, 840]], delay: -2.4 },
  { points: [[1040, 60], [1092, 30], [1144, 60], [1144, 120]], delay: -1.2 },
  { points: [[1196, 330], [1144, 300], [1144, 240], [1196, 210]], delay: -3.6 },
  { points: [[988, 690], [1040, 660], [1040, 600], [1092, 570]], delay: -4.6 },
  { points: [[364, 30], [312, 60], [312, 120]], delay: -3 },
];

const corners = [[52, 30], [52, 150], [0, 60], [104, 60], [0, 120], [104, 120]];

export default function Hexagons() {
  return (
    <svg className="backdrop hexagons" aria-hidden="true">
      <defs>
        <pattern id="hexagon-net" width="104" height="180" patternUnits="userSpaceOnUse">
          <path
            d="M52 0V30L0 60V120L52 150V180M52 30L104 60V120L52 150"
            fill="none"
            stroke="#6E2630"
          />
          {corners.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="#8F3440" />
          ))}
        </pattern>
        <radialGradient id="hexagon-glow">
          <stop offset="0" stopColor="#F2646E" stopOpacity=".6" />
          <stop offset="1" stopColor="#F2646E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#hexagon-net)" />
      {runs.map(({ points, delay }) => {
        const [x, y] = points.at(-1);
        const style = { animationDelay: `${delay}s` };
        return (
          <g key={`${x}-${y}`}>
            <path
              className="hexagon-run"
              d={`M${points.map((point) => point.join(' ')).join('L')}`}
              pathLength="100"
              fill="none"
              stroke="#F2646E"
              strokeWidth="2"
              strokeLinecap="round"
              style={style}
            />
            <circle className="hexagon-glow" cx={x} cy={y} r="46" fill="url(#hexagon-glow)" style={style} />
            <circle cx={x} cy={y} r="4" fill="#F2646E" />
          </g>
        );
      })}
    </svg>
  );
}
