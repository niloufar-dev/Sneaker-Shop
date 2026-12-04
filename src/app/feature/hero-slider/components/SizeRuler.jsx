export default function SizeRuler({ cm = 28, label = "US 9 · 28 cm" }) {
  const unit = 36;
  const width = cm * unit;

  return (
    <div className="flex w-full items-center gap-4 text-neutral-600 ">
      <svg viewBox={`-10 0 ${width + 20} 36`} className="flex-1" aria-hidden="true">
        <line x1="0" y1="1" x2={width} y2="1" stroke="currentColor" />
        {Array.from({ length: cm + 1 }, (_, i) => (
          <g key={i} transform={`translate(${i * unit} 0)`}>
            <line y1="1" y2={i % 5 === 0 ? 14 : 8} stroke="currentColor" />
            {i % 5 === 0 && (
              <text y="30" textAnchor="middle" fontSize="13" fill="currentColor">
                {i}
              </text>
            )}
          </g>
        ))}
      </svg>
      <span className="whitespace-nowrap text-sm">{label}</span>
    </div>
  );
}