"use client";

import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

type FilterType = "all" | "cold-press" | "refined";

export default function ProductsPage() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredProducts = filter === "all"
    ? products
    : products.filter((p) => p.type === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-[var(--dark-brown)] mb-4">Our Products</h1>
        <p className="text-lg text-gray-600">
          Premium quality oils for every need
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setFilter("all")}
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${
            filter === "all"
              ? "bg-[var(--golden-amber)] text-[var(--dark-brown)]"
              : "bg-gray-200 text-gray-700 hover:bg-[var(--olive-green)] hover:text-white"
          }`}
        >
          All Products
        </button>
        <button
          onClick={() => setFilter("cold-press")}
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${
            filter === "cold-press"
              ? "bg-[var(--golden-amber)] text-[var(--dark-brown)]"
              : "bg-gray-200 text-gray-700 hover:bg-[var(--olive-green)] hover:text-white"
          }`}
        >
          Cold Press
        </button>
        <button
          onClick={() => setFilter("refined")}
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${
            filter === "refined"
              ? "bg-[var(--golden-amber)] text-[var(--dark-brown)]"
              : "bg-gray-200 text-gray-700 hover:bg-[var(--olive-green)] hover:text-white"
          }`}
        >
          Refined
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No products found.</p>
      )}
    </div>
  );
}
