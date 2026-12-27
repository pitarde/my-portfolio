const colors = ['#F2EBE1', '#F2646E', '#F0B8A0', '#E9D9CC', '#C92A3C'];

const rings = Array.from({ length: 15 }, (_, i) => {
  const radius = 150 + i * 25;
  const dots = 64 + (i % 3) * 8;
  return {
    radius,
    color: colors[i % 5],
    size: 2.2 + (i % 5) * 1.1,
    opacity: 0.75 - i * 0.035,
    gap: (2 * Math.PI * radius) / dots,
    seconds: 120 + i * 14,
    backwards: i % 2 === 0,
  };
});

// [x, y, radius, colour, seconds]
const circles = [
  [215, 335, 20, '#171111', 9], [300, 190, 9, '#F2646E', 7], [790, 270, 26, '#C92A3C', 11],
  [850, 640, 12, '#F0B8A0', 8], [180, 660, 14, '#F2646E', 10], [690, 850, 18, '#171111', 12],
  [420, 880, 8, '#F2EBE1', 7], [880, 420, 7, '#F2EBE1', 9],
];

// Contact: rings of dots that turn slowly around a red disc.
export default function Sunburst() {
  return (
    <div className="backdrop sunburst-frame" aria-hidden="true">
      <svg className="sunburst" viewBox="0 0 1000 1000">
        <defs>
          <linearGradient id="sunburst-disc" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#C92A3C" />
            <stop offset="1" stopColor="#8A1524" />
          </linearGradient>
        </defs>
        <circle cx="500" cy="500" r="128" fill="url(#sunburst-disc)" />
        {rings.map((ring) => (
          <circle
            key={ring.radius}
            className={ring.backwards ? 'ring ring-backwards' : 'ring'}
            cx="500"
            cy="500"
            r={ring.radius}
            fill="none"
            stroke={ring.color}
            strokeOpacity={ring.opacity}
            strokeWidth={ring.size}
            strokeLinecap="round"
            strokeDasharray={`0 ${ring.gap}`}
            style={{ animationDuration: `${ring.seconds}s` }}
          />
        ))}
        {circles.map(([x, y, r, color, seconds]) => (
          <circle
            key={`${x}-${y}`}
            className="float"
            cx={x}
            cy={y}
            r={r}
            fill={color}
            style={{ animationDuration: `${seconds}s`, animationDelay: `-${seconds / 3}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
