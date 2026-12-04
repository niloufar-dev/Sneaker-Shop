"use client";
import React, { useState } from "react";
import ProductCard from "../products/component/ProductCard";
import CategoryTabs from "./CategoryTabs";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { X } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import Reveal from "../motion/Reveal";
const filterColors = [
  { name: "white", value: "#f5f5f0" },
  { name: "grey", value: "#9ca3a7" },
  { name: "black", value: "#202124" },
  { name: "brown", value: "#805638" },
  { name: "tomato", value: "#d43d2d" },
  { name: "orange", value: "#e98237" },
  { name: "yellow", value: "#e5c83f" },
  { name: "green", value: "#527c58" },
  { name: "blue", value: "#4778b5" },
  { name: "purple", value: "#927bc5" },
  { name: "pink", value: "#e9a1b6" },
];

const priceOptions = [
  { label: "Under $75", value: "under-75" },
  { label: "$75 to $125", value: "75-125" },
  { label: "$125 to $175", value: "125-175" },
  { label: "Over $175", value: "over-175" },
];

export default function ShopListing({ products, category }) {
  
  const [sort, setSort] = useState("featured");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);

  const filteredProducts = products.filter((product) => {
    const matchesColor =
      !selectedColor ||
      product.colors.some((color) => color.id === selectedColor);

    const price = Number(product.price);

    const matchesPrice =
      !selectedPrice ||
      (selectedPrice === "under-75" && price < 75) ||
      (selectedPrice === "75-125" && price >= 75 && price <= 125) ||
      (selectedPrice === "125-175" && price > 125 && price <= 175) ||
      (selectedPrice === "over-175" && price > 175);

    return matchesColor && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "price-asc") {
      return a.price - b.price;
    }

    if (sort === "price-desc") {
      return b.price - a.price;
    }

    return 0;
  });
  return (
    <div>
      <section className="px-4 pb-16 lg:px-6 ">
        <div className="flex flex-col-reverse gap-3 border-b border-gray-300 md:flex-row md:items-center md:justify-between pt-4">
          <CategoryTabs active={category ? category : "All"} />

          <div className="flex gap-3 md:pb-2">
            <Button
              variant="outline"
              onClick={() => setIsFilterOpen(true)}
              className="h-12! rounded-full bg-white px-5 border-gray-400"
            >
              <SlidersHorizontal className="size-4" />
              Filters
            </Button>

            <label className="flex h-12 items-center gap-2 rounded-full border border-gray-400 bg-white px-5 text-sm">
              <span className="text-neutral-500">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent font-medium outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>

        <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <SheetContent
            side="right"
            showCloseButton={false}
            className="!inset-0 !h-dvh !w-full !max-w-none gap-0 rounded-none border-0 bg-[#f7f7f5] p-0 sm:!inset-y-2 sm:!right-2 sm:!left-auto sm:!h-auto sm:!w-[430px] sm:rounded-3xl"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <SheetTitle className="text-2xl font-extrabold uppercase tracking-tight">
                Filters
              </SheetTitle>

              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="flex size-11 items-center justify-center rounded-full bg-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5">
              <section className="rounded-3xl bg-white p-4">
                <h3 className="mb-4 text-xs font-medium uppercase tracking-wider text-neutral-500">
                  Colour
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  {filterColors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() =>
                        setSelectedColor(
                          color.name == selectedColor ? null : color.name,
                        )
                      }
                      className={`flex h-11 items-center gap-2 rounded-xl border px-2 text-sm transition ${
                        selectedColor === color.name
                          ? "border-black bg-[#f7f7f5]"
                          : "border-gray-200"
                      }`}
                    >
                      <span
                        className="size-5 shrink-0 rounded-full border border-black/10"
                        style={{ backgroundColor: color.value }}
                      />

                      <span>{color.name}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="rounded-3xl bg-white p-4">
                <h3 className="mb-5 text-xs font-medium uppercase tracking-wider text-neutral-500">
                  Price
                </h3>

                <div className="space-y-5">
                  {priceOptions.map((price) => (
                    <label
                      key={price.value}
                      className="flex cursor-pointer items-center gap-3 text-sm"
                    >
                      <Checkbox
                        checked={selectedPrice === price.value}
                        onCheckedChange={(checked) =>
                          setSelectedPrice(checked ? price.value : null)
                        }
                        className="size-5 rounded-md"
                      />

                      {price.label}
                    </label>
                  ))}
                </div>
              </section>
            </div>

            <div className="m-2 flex items-center gap-3 rounded-2xl bg-white p-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedColor(null);
                  setSelectedPrice(null);
                }}
                className="flex-1 text-left text-sm underline"
              >
                Clear all
              </button>

              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="h-12 flex-[1.5] rounded-full bg-black text-sm font-semibold text-white"
              >
                Show products
              </button>
            </div>
          </SheetContent>
        </Sheet>
        

        {sortedProducts.length > 0 ? (
  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {sortedProducts.map((item, i) => (
      <Reveal key={item.id} delay={(i % 4) * 0.08} y={30} amount={0.1}>
        <ProductCard product={item} />
      </Reveal>
    ))}
  </div>
) : (
  <div className="py-20 text-center">
    <h2 className="text-xl font-bold">No products found</h2>
    <p className="mt-2 text-sm text-neutral-500">
      Try changing your filters.
    </p>
  </div>
)}
      </section>
    </div>
  );
}
