export default function ColorSwatches({ colors, active, onSelect }) {
  return (
    <div className="flex items-center gap-3">
      {colors.map((color, i) => (
        <button
          key={color.name}
          onClick={() => onSelect(i)}
          aria-label={color.name}
          aria-pressed={i === active}
          className={`size-10 rounded-full border p-1 ${i === active ? "border-neutral-900" : "border-transparent"}`}
        >
          <span
            className="block size-full rounded-full"
            style={{ background: `linear-gradient(135deg, ${color.swatch[0]} 50%, ${color.swatch[1]} 50%)` }}
          />
        </button>
      ))}
      <span className="text-sm">{colors[active].name}</span>
    </div>
  );
}