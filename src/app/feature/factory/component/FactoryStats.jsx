const stats = [
  { value: "2", label: "family factories" },
  { value: "11 min", label: "between them by van" },
  { value: "8", label: "years making Amble" },
  { value: "$45", label: "to resole a Court 78" },
];

export default function FactoryStats() {
  return (
    <section className="px-4 pb-16 lg:px-8">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 ">
        {stats.map((stat) => (
          <div key={stat.label} className="border-t border-gray-300 pt-4">
            <dt className="text-5xl tracking-tight">{stat.value}</dt>
            <dd className="mt-2 text-xs text-neutral-500">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}