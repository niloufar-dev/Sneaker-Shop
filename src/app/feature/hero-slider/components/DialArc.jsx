const CX = 800, CY = 900, R = 800;

const ticks = Array.from({ length: 101 }, (_, i) => {
  const angle = ((200 + i * 1.4) * Math.PI) / 180;
  const length = i % 10 === 0 ? 40 : 22;
  const point = (r) => ({
    x: (CX + r * Math.cos(angle)).toFixed(2),
    y: (CY + r * Math.sin(angle)).toFixed(2),
  });
  return { from: point(R), to: point(R + length) };
});

export default function DialArc() {
  return (
    <svg
      viewBox="0 0 1600 700"
      className="pointer-events-none absolute inset-0 h-full w-full text-neutral-300 "
      aria-hidden="true"
    >
      {ticks.map(({ from, to }, i) => (
        <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="currentColor" strokeWidth="1.5" />
      ))}
    </svg>
  );
}