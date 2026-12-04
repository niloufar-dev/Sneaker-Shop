"use client"
import Image from "next/image";
import { motion } from "motion/react";
function PillImage({ src, alt }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={128}
      height={52}
      className="inline-block align-middle w-[2.2em] h-[0.9em] mx-1 rounded-full object-cover"
    />
  );
}

export default function BrandStatement() {
  return (
    <section className="px-7 py-34">
      <motion.h2
      initial={{ opacity: 0, y: 60 }}
     whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
       className="md:w-187.5 mx-auto max-w-4xl text-center text-3xl lg:text-5xl leading-tight tracking-tighter">
        Step into the <PillImage src="/products/the-daily/sky/on-foot.avif" alt="" /> city
        in shoes made for{" "}
        <span className="text-neutral-400">
          long walks, <PillImage src="/products/tempo/lime/on-foot.avif" alt="" /> easy
          runs and <PillImage src="/products/ridge/olive/on-foot.avif" alt="" /> dry
          trails, all the way home.
        </span>
      </motion.h2>
    </section>
  );
}