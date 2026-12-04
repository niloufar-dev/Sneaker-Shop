import Image from "next/image";

const steps = [
  {
    title: "Cut",
    image: "/cut.avif",
    text: "Uppers are cut by hand from full hides and recycled knit, a few pairs at a time, so nothing is wasted on the bench.",
  },
  {
    title: "Stitch",
    image: "/stitch.avif",
    text: "Four stitchers join every upper in the first factory. The tomato heel tab goes on last, by the same hands.",
  },
  {
    title: "Mould",
    image: "/mould.avif",
    text: "Eleven minutes across town, the second factory presses the foam soles and lets them cool overnight before they are trimmed.",
  },
  {
    title: "Last",
    image: "/last.avif",
    text: "Each upper is pulled over a wooden last and joined to its sole by hand. Court 78 is stitched, never only glued.",
  },
];

export default function HowItsMade() {
  return (
    <section className="px-4 pb-20 lg:px-8">
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-extrabold uppercase leading-none tracking-tight">
          How a pair <span className="text-[#a3a7aa]">is made</span>
        </h2>
        <p className="text-sm text-neutral-500">
          Four steps, two buildings, about three days from hide to box.
        </p>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-[28px] shadow-2xl bg-white p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
              <Image
                src={step.image}
                alt={step.title}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="px-4 pb-5 pt-4">
              <div className="flex items-baseline gap-3">
                <span className="text-[11px] text-neutral-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-semibold uppercase">{step.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-5 text-neutral-600">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}