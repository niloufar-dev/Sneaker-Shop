import Image from "next/image";
import Link from "next/link";

export default function FactoriesHero() {
  return (
    <section className="px-4 pb-10 pt-24 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
        <Link href="/" className="hover:text-black">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-black">Our factories</span>
      </nav>

      <h1 className="mt-4 text-[clamp(3rem,7vw,5.5rem)] font-extrabold uppercase leading-none tracking-tight">
        Our <span className="text-[#a3a7aa]">Factories</span>
      </h1>
      <p className="mt-4 max-w-sm text-sm text-neutral-700">
        Elche has made shoes for a hundred years. Two family-run factories here,
        eleven minutes apart, make every pair we sell.
      </p>

      <div className="mt-8 rounded-[28px] shadow bg-white p-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] md:aspect-[7/3] ">
          <Image
            src="/factory.avif"
            alt="Unloading a van outside the first factory in Elche"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}