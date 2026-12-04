export default function SliderArrows({ current, total, onStep }) {
  const button = "size-11 rounded-lg border border-neutral-300";

  return (
    <div className="hidden md:flex items-center gap-3">
      <button className={button} onClick={() => onStep(-1)} aria-label="Previous">‹</button>
      <span className="hidden text-sm md:inline">{current + 1} / {total}</span>
      <button className={button} onClick={() => onStep(1)} aria-label="Next">›</button>
    </div>
  );
}