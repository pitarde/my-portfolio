const WIDTH = 2880; // two screens wide, so the drift can repeat without a jump
const STEP = 40;

function wavePath({ base, height, period, phase }) {
  const points = Array.from({ length: WIDTH / STEP + 1 }, (_, i) => {
    const x = i * STEP;
    const angle = (2 * Math.PI * x) / period;
    return [x, base + height * Math.sin(angle + phase) + height * 0.35 * Math.sin(2 * (angle + phase))];
  });
  let d = `M0 ${points[0][1].toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const [x, y] = points[i];
    const [nextX, nextY] = points[i + 1];
    d += `Q${x} ${y.toFixed(1)} ${(x + nextX) / 2} ${((y + nextY) / 2).toFixed(1)}`;
  }
  return `${d}L${WIDTH} ${points.at(-1)[1].toFixed(1)}`;
}

const waves = [
  { base: 150, height: 46, period: 1440, phase: 0, fill: 'rgba(165,22,42,.1)', stroke: 'rgba(165,22,42,.35)', seconds: 46 },
  { base: 200, height: 38, period: 720, phase: 1.4, fill: 'rgba(165,22,42,.12)', stroke: 'rgba(165,22,42,.45)', seconds: 34 },
  { base: 230, height: 52, period: 1440, phase: 2.6, fill: 'rgba(94,13,23,.12)', stroke: 'rgba(94,13,23,.4)', seconds: 58 },
  ...Array.from({ length: 6 }, (_, i) => ({
    base: 185 + i * 9, height: 44, period: 1440, phase: 0.5 + i * 0.16, stroke: 'rgba(94,13,23,.28)', seconds: 40,
  })),
  // The last wave has the colour of the contact section, so the two flow together.
  { base: 378, height: 20, period: 1440, phase: 4, fill: '#5E0D17', stroke: '#5E0D17', seconds: 28 },
].map((wave) => ({ ...wave, d: wavePath(wave) }));

// Certificates: soft layers that drift sideways.
export default function Waves() {
  return (
    <svg className="backdrop waves" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
      {waves.map(({ d, fill, stroke, seconds }) => (
        <g key={d} className="wave" style={{ animationDuration: `${seconds}s` }}>
          {fill && <path d={`${d}L${WIDTH} 420L0 420Z`} fill={fill} />}
          <path d={d} fill="none" stroke={stroke} strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}
