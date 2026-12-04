import Image from "next/image";

export default function MadeByFamily() {
  return (
    <section className="px-4 pb-20 lg:px-8">
      <div className="grid gap-2 rounded-[28px] shadow-2xl bg-white p-2 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] lg:aspect-auto lg:min-h-[640px]">
          <Image
            src="/family.avif"
            alt="Carmen and Javi in the first factory"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center px-6 py-10 lg:px-16">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold uppercase leading-none tracking-tight">
            Made by <span className="text-[#a3a7aa]">a family</span>
          </h2>
          <p className="mt-6 max-w-md text-2xl leading-8 tracking-tight">
            We were making shoes for other people&apos;s names for thirty years.
            Now our own name is on the inside of the tongue.
          </p>
          <p className="mt-6 max-w-xs text-sm text-neutral-500">
            Carmen and Javi run the first factory, where every upper is cut and stitched.
          </p>
        </div>
      </div>
    </section>
  );
}