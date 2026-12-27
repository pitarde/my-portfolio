const RED = '#A5162A';
const DARK = '#8A1524';
const BRIGHT = '#C92A3C';

// Each bar: [x, y, width, colour]. The whole group is then turned 45 degrees.
const bottomRight = {
  size: 720,
  center: 560,
  bars: [
    [-60, -250, 330, RED], [60, -205, 420, DARK], [-190, -160, 240, BRIGHT], [120, -115, 380, RED],
    [-40, -70, 120, '#E4626C'], [30, -25, 460, DARK], [-230, 20, 300, RED], [110, 20, 330, BRIGHT],
    [-90, 65, 520, DARK], [-330, 110, 210, BRIGHT], [-70, 110, 400, RED], [-200, 155, 120, BRIGHT],
    [-30, 155, 420, DARK], [-300, 200, 560, RED], [-420, 245, 260, DARK], [-110, 245, 420, BRIGHT],
    [-380, 290, 640, RED],
  ],
  outlines: [[-420, 65, 290], [-260, -115, 340]],
};
const topLeft = {
  size: 400,
  center: 60,
  bars: [
    [-260, -40, 300, RED], [-200, 5, 330, DARK], [-250, 50, 240, BRIGHT], [90, 48, 60, '#E9D9CC'],
    [-260, 95, 400, RED], [-280, 140, 300, DARK],
  ],
  outlines: [[60, -40, 150]],
};

function BarGroup({ size, center, bars, outlines, className }) {
  return (
    <svg className={`backdrop ${className}`} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <g transform={`translate(${center} ${center}) rotate(-45)`}>
        {bars.map(([x, y, width, color], i) => (
          <rect
            key={`${x}${y}`}
            className="bar"
            x={x}
            y={y}
            width={width}
            height="30"
            rx="15"
            fill={color}
            style={{ animationDuration: `${9 + ((i * 5) % 8)}s`, animationDelay: `-${(i * 3) % 11}s` }}
          />
        ))}
        {outlines.map(([x, y, width]) => (
          <rect
            key={`${x}${y}`}
            x={x}
            y={y}
            width={width}
            height="30"
            rx="15"
            fill="none"
            stroke="#E9D9CC"
            strokeOpacity=".5"
          />
        ))}
      </g>
    </svg>
  );
}

// Tech stack: rounded bars that slide back and forth in two corners.
export default function DiagonalBars() {
  return (
    <>
      <BarGroup {...bottomRight} className="bars-bottom-right" />
      <BarGroup {...topLeft} className="bars-top-left" />
    </>
  );
}
