import { useEffect, useRef } from 'react';

const GAP = 11; // space between dots
const ROWS = 34;

function drawWave(ctx, width, height, time) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#5E0D17';
  const columns = Math.ceil(width / GAP);
  for (let row = 0; row <= ROWS; row += 1) {
    const depth = row / ROWS;
    const size = 1 + 1.7 * depth;
    ctx.globalAlpha = 0.1 + 0.5 * depth;
    for (let column = -4; column <= columns + 4; column += 1) {
      const start = column * GAP;
      const u = start / Math.max(width, 700);
      const x = start + Math.sin(depth * 4 + u * 5 + time * 0.3) * 34;
      const y =
        height * (0.66 - (0.42 * start) / width) +
        Math.sin(u * 5.2 + time * 0.32) * 90 +
        Math.sin(u * 10 - time * 0.45 + depth) * 46 +
        (depth - 0.35) * 330 * (0.55 + 0.45 * Math.sin(u * 4 + 1.2 + time * 0.22));
      ctx.fillRect(x, y, size, size);
    }
  }
  ctx.globalAlpha = 1;
}

// Projects: a sheet of dots that flows. It rests when off screen or when the
// visitor prefers reduced motion.
export default function ParticleWave() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let last = 0;

    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 32) return; // about 30 pictures a second is enough
      last = now;
      drawWave(ctx, width, height, now / 1000);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !calm.matches) frame = requestAnimationFrame(loop);
      else drawWave(ctx, width, height, last ? last / 1000 : 4);
    };
    const resize = () => {
      const density = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * density;
      canvas.height = height * density;
      ctx.setTransform(density, 0, 0, density, 0, 0);
      drawWave(ctx, width, height, last ? last / 1000 : 4);
    };

    const sizeWatcher = new ResizeObserver(resize);
    const viewWatcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    sizeWatcher.observe(canvas);
    viewWatcher.observe(canvas);
    calm.addEventListener('change', update);

    return () => {
      cancelAnimationFrame(frame);
      sizeWatcher.disconnect();
      viewWatcher.disconnect();
      calm.removeEventListener('change', update);
    };
  }, []);

  return <canvas ref={canvasRef} className="backdrop" aria-hidden="true" />;
}
