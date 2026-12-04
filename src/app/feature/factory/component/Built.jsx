import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

const resoleSteps = [
  { day: "Day 1", title: "Send them in", text: "Ask for a free label, box them up, drop them at the post office." },
  { day: "Day 4", title: "We resole in Elche", text: "The old sole is cut away and a new one is stitched on by hand." },
  { day: "Day 14", title: "Back on your feet", text: "Cleaned, re-laced and posted home, ready for the next ten years." },
];

export default function Built() {
  return (
    <section className="px-4 pb-24 lg:px-8">
      <div className="grid gap-2 rounded-[28px] shadow-2xl bg-white p-2 lg:grid-cols-2">
        <div className="px-4 py-8 lg:px-10 lg:py-12">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold uppercase leading-none tracking-tight">
            Built to be <span className="text-[#a3a7aa]">resoled</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-5 text-neutral-600">
            Court 78 is stitched to its sole, so when the tread wears through we can
            take it off and stitch on a new one in the same room it was made in.
            Send them back, and they come home in about two weeks.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {resoleSteps.map((step) => (
              <li key={step.day} className="rounded-2xl bg-[#f7f7f5] p-4">
                <Badge variant="outline" className="h-5 bg-white px-2 text-[10px] font-normal">
                  {step.day}
                </Badge>
                <h3 className="mt-3 text-sm font-semibold">{step.title}</h3>
                <p className="mt-1 text-xs leading-4 text-neutral-500">{step.text}</p>
              </li>
            ))}
          </ul>

          <p className="mt-6 flex items-baseline gap-2">
            <span className="text-xl">$45</span>
            <span className="text-xs text-neutral-500">a pair, shipping both ways included</span>
          </p>

          <Link
            href="/resole"
            className={buttonVariants({
              className: "mt-4 h-11 rounded-full bg-neutral-900 px-5 text-xs text-white hover:bg-neutral-700",
            })}
          >
            How resoling works
          </Link>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] lg:aspect-auto lg:min-h-[560px]">
          <Image
            src="/resole.avif"
            alt="A Court 78 next to its new sole"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}