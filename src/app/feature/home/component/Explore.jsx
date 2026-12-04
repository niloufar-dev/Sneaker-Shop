import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../../motion/Reveal";

const items = [
  { title: "Everyday", text: "For city miles and long days on your feet.", image: "/products/the-daily/sky/on-foot.avif", href: "/shop/everyday" },
  { title: "Running", text: "Cushioned shoes for easy road miles.", image: "/products/tempo/lime/on-foot.avif", href: "/shop/running" },
  { title: "Trail", text: "Grippy soles for dry forest paths.", image: "/products/ridge/olive/on-foot.avif", href: "/shop/trail" },
];

export default function Explore() {
  return (
    <section className="px-4 py-12 lg:px-9">
      <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end">
        <h2 className="flex-1 text-[clamp(2.7rem,4vw,4.5rem)] font-extrabold uppercase leading-[0.95]">
          Explore our <br />
          <span className="text-[#a3a7aa]">collection</span>
        </h2>
        <p className="max-w-md flex-1 text-[clamp(0.95rem,2vw,1rem)] text-[#414243]">
          Five shoes, each built for one kind of day. Find the right pair for how you spend yours.
        </p>
      </Reveal>

      <div className="flex flex-col gap-5 md:h-[80vh] md:flex-row">
        {items.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 0.15}
            y={60}
            className="group h-[420px] transition-[flex-grow] duration-500 md:h-auto md:flex-1 md:first:flex-[1.5] md:hover:flex-[1.5]"
          >
            <Link
              href={item.href}
              className="relative block size-full overflow-hidden rounded-2xl"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-xl bg-white p-4 transition duration-500 md:translate-y-4 md:opacity-0 md:group-first:translate-y-0 md:group-first:opacity-100 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                <div>
                  <h3 className="text-xl font-medium">{item.title}</h3>
                  <p className="text-sm text-neutral-500">{item.text}</p>
                </div>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white transition-colors hover:bg-[#f0492a]">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-12 flex justify-center">
        <Link href="/shop" className="rounded-lg bg-neutral-900 px-8 py-4 font-semibold text-white">
          Explore all shoes
        </Link>
      </Reveal>
    </section>
  );
}