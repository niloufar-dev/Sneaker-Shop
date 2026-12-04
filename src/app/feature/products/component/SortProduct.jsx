"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";

export default function SortProduct({ products }) {
  const [sort, setSort] = useState("featured");

  const sortedProducts = [...products].sort((a, b) => {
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
      <div className="mb-6 flex justify-end">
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

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {sortedProducts.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}