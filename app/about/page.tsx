import Image from "next/image";

export default function AboutPage() {
  return (
    <div>
      <section className="bg-[var(--forest-green)] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">About Pure Oils</h1>
          <p className="text-xl text-gray-200">Our story of quality and tradition</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[var(--dark-brown)] mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                At Pure Oils, we are dedicated to providing the highest quality cold press and refined oils.
                Our journey began with a simple goal: to bring pure, natural oils to every household.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We work directly with farmers and producers to ensure that every bottle meets our strict
                quality standards. From farm to bottle, we maintain the natural goodness
                that makes our oils unique.
              </p>
              <p className="text-lg text-gray-600">
                Our commitment to quality means we never compromise on purity. Every
                batch is tested to ensure you get only the best.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&h=600&fit=crop"
                alt="Our oils"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--warm-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[var(--dark-brown)] mb-12">
            Our Production Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-3xl font-bold text-[var(--golden-amber)] mb-4">01</div>
              <h3 className="text-xl font-semibold mb-2">Selection</h3>
              <p className="text-gray-600">
                We carefully select premium quality seeds and fruits from trusted farms.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-3xl font-bold text-[var(--golden-amber)] mb-4">02</div>
              <h3 className="text-xl font-semibold mb-2">Extraction</h3>
              <p className="text-gray-600">
                Using traditional cold press methods or refined processes to extract pure oil.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-3xl font-bold text-[var(--golden-amber)] mb-4">03</div>
              <h3 className="text-xl font-semibold mb-2">Quality Check</h3>
              <p className="text-gray-600">
                Every batch is tested for purity, freshness, and nutritional content.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[var(--dark-brown)] mb-12">
            Quality Commitment
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-2">🌱</div>
              <h3 className="font-semibold">100% Natural</h3>
              <p className="text-sm text-gray-600">No additives or chemicals</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🔬</div>
              <h3 className="font-semibold">Lab Tested</h3>
              <p className="text-sm text-gray-600">Every batch verified</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">📦</div>
              <h3 className="font-semibold">Fresh Packed</h3>
              <p className="text-sm text-gray-600">Maximum freshness guaranteed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🌍</div>
              <h3 className="font-semibold">Sustainably Sourced</h3>
              <p className="text-sm text-gray-600">Environmentally responsible</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}