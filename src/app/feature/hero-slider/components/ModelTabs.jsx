"use client";
import { motion } from "motion/react";

export default function ModelTabs({ items, active, onSelect }) {
  return (
    <nav className="flex w-full max-w-full justify-center rounded-full bg-white/70 p-1 backdrop-blur md:w-auto md:gap-1">
      {items.map((item, i) => (
        <button
          key={item.id}
          onClick={() => onSelect(i)}
          aria-pressed={i === active}
          className="relative flex-auto whitespace-nowrap rounded-full px-1 py-2 text-[13px] min-[400px]:text-xs md:flex-none md:px-5 md:text-sm"
        >
          {i === active && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-neutral-900" />}
          <span className={`relative ${i === active ? "text-white" : ""}`}>{item.name}</span>
        </button>
      ))}
    </nav>
  );
}