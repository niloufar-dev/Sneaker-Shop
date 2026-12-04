"use client";
import { AnimatePresence, motion } from "motion/react";

const word = {
  enter: {},
  center: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
  exit: { transition: { staggerChildren: 0.04 } },
};

const letter = {
  enter: (dir) => ({ y: `${dir * 100}%`, opacity: 0 }),
  center: { y: "0%", opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  exit: (dir) => ({
    y: `${dir * -100}%`,
    opacity: 0,
    transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] },
  }),
};

export default function BigTitle({ text, dir }) {
  const fontSize = `min(23vw, ${130 / text.length}vw)`;

  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center ">
      <div className="relative h-[1em] w-full overflow-hidden font-bold uppercase leading-none" style={{ fontSize }}>
        <AnimatePresence initial={false} custom={dir}>
          <motion.h2
            key={text}
            aria-label={text}
            variants={word}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 flex justify-center "
          >
            {[...text].map((char, i) => (
              <motion.span key={i} custom={dir} variants={letter} className="inline-block whitespace-pre" aria-hidden="true">
                {char}
              </motion.span>
            ))}
          </motion.h2>
        </AnimatePresence>
      </div>
    </div>
  );
}