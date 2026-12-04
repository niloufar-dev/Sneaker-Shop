"use client";
import { useState } from "react";
import { MotionConfig } from "motion/react";
import { products } from "../data/products";
import BigTitle from "./BigTitle";
import ShoeImage from "./ShoeImage";
import ModelTabs from "./ModelTabs";
import SliderArrows from "./SliderArrows";
import ColorSwatches from "./ColorSwatches";
import DialArc from "./DialArc";
import SizeRuler from "./SizeRuler";

export default function HeroSlider() {
  const [{ index, dir, colorIndex }, setSlide] = useState({ index: 0, dir: 1, colorIndex: 0 });
  const product = products[index];
  const color = product.colors[colorIndex];
  const total = products.length;

  const select = (next) => {
    if (next === index) return;
    setSlide({ index: next, dir: next > index ? 1 : -1, colorIndex: 0 });
  };

  const step = (d) => setSlide({ index: (index + d + total) % total, dir: d, colorIndex: 0 });

  const selectColor = (i) =>
    setSlide({ index, dir: i > colorIndex ? 1 : -1, colorIndex: i });

  return (
    <MotionConfig reducedMotion="user">
      <section
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="flex h-[calc(100dvh-5rem)] flex-col overflow-hidden bg-[#ededE8] px-6 py-3 text-neutral-900"
      >
        <header className="relative z-20 flex flex-col items-center gap-3 md:flex-row md:justify-between">
          <p className="hidden text-sm text-neutral-600 lg:flex">Designed in Portland. <br /> Made in Elche, Spain.</p>
          <ModelTabs items={products} active={index} onSelect={select} />
          <SliderArrows current={index} total={total} onStep={step} />
        </header>

        <div className="relative min-h-0 flex-1">
          <DialArc />
          <BigTitle text={product.name} dir={dir} />
          <ShoeImage src={color.image} alt={`${product.name} ${color.name}`} dir={dir} onSwipe={step} />
        </div>

        <div className="mx-auto w-full max-w-4xl ">
          <SizeRuler />
        </div>

        <footer className="relative z-20 mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-300 pt-4">
          <p className="max-w-sm">
            <strong>The {product.name}.</strong> {product.description}
          </p>
          <ColorSwatches colors={product.colors} active={colorIndex} onSelect={selectColor} />
          <button className="rounded-lg bg-neutral-900 px-6 py-3 text-white">Shop now</button>
        </footer>
      </section>
    </MotionConfig>
  );
}