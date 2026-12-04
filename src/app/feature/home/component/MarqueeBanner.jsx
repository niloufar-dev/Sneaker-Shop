import Image from "next/image";

const top = [
  { text: "Free shipping over $75", image: "/products/tempo/lime/side.avif" },
  { text: "Made in Elche, Spain", image: "/products/ridge/olive/side.avif" },
  { text: "60-day returns, worn or not", image: "/products/roamer/tan/side.avif" },
];

const bottom = [
  { text: "Sizes 6 to 13 and wide fits", image: "/products/float/sky/side.avif" },
  { text: "Court 78 resoled for $45", image: "/products/plaza/grey/side.avif" },
  { text: "Free size swaps", image: "/products/the-daily/tomato/side.avif" },
];

function Row({ texts, reverse, color }) {
  return (
    <div className="flex overflow-hidden py-1">
    
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1}
          className={`marquee-track flex min-w-full shrink-0 items-center justify-around gap-8 pr-8 ${
  reverse ? "marquee-reverse" : ""
}`}
        >
          {texts.map((item) => (
            <div key={item.text} className="flex items-center gap-8">
              <span className={`whitespace-nowrap text-2xl font-bold uppercase md:text-5xl ${color}`}>
                {item.text}
              </span>
              <Image src={item.image} alt="" width={100} height={70} className="h-10 w-auto md:h-16" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function MarqueeBanner() {
  return (
    <section className="px-4 py-16 lg:px-9">
      <div className="overflow-hidden rounded-2xl  py-4  bg-[#ebe0d5] rounded-[15px]">
        <Row texts={top} color="text-neutral-900" />
        <Row texts={bottom} reverse color="text-[#a3a7aa]" />
      </div>
    </section>
  );
}