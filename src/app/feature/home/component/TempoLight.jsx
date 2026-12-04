import Image from "next/image";
import Link from "next/link";
import Reveal from "../../motion/Reveal";

const leftImages = ["/spot-1.avif", "/spot-2.avif"];
const rightImages = ["/spot-3.avif", "/spot-4.avif"];

function Column({ images, delay = 0 }) {
  return (
    <div className="grid grid-cols-2 gap-5 lg:flex lg:flex-col">
      {images.map((src, index) => (
        <Reveal
          key={src}
          delay={delay + index * 0.1}
          y={50}
          className="relative aspect-[3/4] overflow-hidden rounded-2xl lg:aspect-auto lg:flex-1"
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover"
          />
        </Reveal>
      ))}
    </div>
  );
}

export default function TempoSpotlight() {
  return (
    <>
      <Reveal className="mb-10 mt-10 flex flex-col items-center gap-4">
        <h2 className="flex-1 px-3 text-center text-[clamp(2.7rem,4vw,4.5rem)] font-extrabold uppercase leading-[0.95]">
          Built For Miles,
          <br />
          <span className="text-[#a3a7aa]">Worn All Day</span>
        </h2>
        <p className="max-w-lg flex-1 px-3 text-center text-[clamp(0.95rem,2vw,1rem)] text-[#414243]">
          Foam that gives back, uppers that breathe, soles we can replace.
        </p>
      </Reveal>

      <section className="grid gap-5 px-4 py-10 lg:min-h-[900px] lg:grid-cols-[1fr_2fr_1fr] lg:px-11">
        <Column images={leftImages} delay={0.1} />

        <Reveal
          y={60}
          className="group relative order-first flex flex-col items-center justify-between gap-6 overflow-hidden rounded-2xl bg-[#f0492a] px-6 py-12 text-center text-white lg:order-none"
        >
          <h2 className="text-[clamp(2.5rem,4.5vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
            Go long, <br /> stay light
          </h2>

          <div className="relative flex w-full flex-1 items-center justify-center">
            <Image
              src="/products/tempo/silver-cobalt/side.avif"
              alt="Tempo running shoe"
              width={800}
              height={600}
              className="relative h-auto w-full max-w-2xl duration-1000 group-hover:-rotate-10"
            />
          </div>

          <p className="relative max-w-lg text-sm text-white/85 md:text-lg">
            Tempo&apos;s channelled rocker rolls you forward when your legs stop
            wanting to. 40 mm of foam, 255 g.
          </p>

          <Link
            href="/shop/running/tempo"
            className="relative rounded-full bg-white px-8 py-4 font-medium text-black transition-transform hover:scale-105"
          >
            Shop Tempo
          </Link>
        </Reveal>

        <Column images={rightImages} delay={0.2} />
      </section>
    </>
  );
}