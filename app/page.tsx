import Link from "next/link";
import Image from "next/image";
import { featuredProducts } from "./data/products";
import ProductCard from "./components/ProductCard";

export default function Home() {
  return (
    <div>
      <section className="relative bg-[var(--forest-green)] text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=1200&h=600&fit=crop"
            alt="Olive oil background"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Pure & Natural <span className="text-[var(--golden-amber)]">Oils</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Premium cold press and refined oils for your healthy lifestyle
          </p>
          <Link
            href="/products"
            className="inline-block bg-[var(--golden-amber)] text-[var(--dark-brown)] px-8 py-3 rounded-full font-semibold hover:bg-[var(--olive-green)] hover:text-white transition-colors"
          >
            Explore Our Products
          </Link>
        </div>
      </section>

      <section className="py-16 bg-[var(--warm-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-[var(--dark-brown)]">
            Why Choose Our Oils?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-xl font-semibold mb-2">100% Natural</h3>
              <p className="text-gray-600">Pure oils extracted without any chemicals or additives</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-xl font-semibold mb-2">Cold Pressed</h3>
              <p className="text-gray-600">Traditional extraction methods preserve nutrients</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-semibold mb-2">Quality Tested</h3>
              <p className="text-gray-600">Every batch tested for purity and freshness</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--dark-brown)]">
              Featured Products
            </h2>
            <Link
              href="/products"
              className="text-[var(--olive-green)] hover:text-[var(--golden-amber)] font-semibold"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--dark-brown)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Contact us today for bulk orders and inquiries
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[var(--golden-amber)] text-[var(--dark-brown)] px-8 py-3 rounded-full font-semibold hover:bg-[var(--olive-green)] hover:text-white transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
