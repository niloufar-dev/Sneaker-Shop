"use client";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";

const ease = [0.22, 1, 0.36, 1];

const variants = {
  enter: (dir) => ({
    x: `${dir * 100}vw`,
    rotate: dir * 25,
    scale: 0.7,
    opacity: 0,
    filter: "blur(18px)",
  }),
  center: {
    x: "0vw",
    rotate: 0,
    scale: 1,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      delay: 0.3,
      ease: [0.22, 1.25, 0.36, 1], // تکون ریز آخر
      filter: { duration: 0.7, delay: 0.3, ease: "easeOut" },
      opacity: { duration: 0.4, delay: 0.3 },
    },
  },
  exit: (dir) => ({
    x: [null, `${dir * 6}vw`, `${dir * -100}vw`], // عقب، بعد پرتاب
    rotate: [null, dir * 6, dir * -30],
    scale: [null, 1.05, 0.7],
    opacity: [null, 1, 0],
    filter: ["blur(0px)", "blur(2px)", "blur(20px)"],
    transition: { duration: 0.7, times: [0, 0.3, 1], ease: "easeInOut" },
  }),
};
export default function ShoeImage({ src, alt, dir, onSwipe }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), { stiffness: 80, damping: 15 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), { stiffness: 80, damping: 15 });

  const handleMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - box.left) / box.width - 0.5);
    mouseY.set((e.clientY - box.top) / box.height - 0.5);
  };

  const reset = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="absolute inset-0 z-10" onPointerMove={handleMove} onPointerLeave={reset}>
      <AnimatePresence initial={false} custom={dir}>
        <motion.div
          key={src}
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, { offset }) => {
            if (Math.abs(offset.x) > 80) onSwipe(offset.x < 0 ? 1 : -1);
          }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ perspective: 1000 }}
        >
          <motion.div style={{ rotateX, rotateY }} className="w-full md:w-[85%]">
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src={src}
                alt={alt}
                width={1600}
                height={960}
                priority
                draggable={false}
                className="lg:-top-13 lg:relative h-auto w-full -rotate-1 scale-140 lg:scale-90 drop-shadow-[0_35px_30px_rgba(0,0,0,0.3)] md:scale-100"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}