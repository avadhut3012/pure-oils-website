import Image from "next/image";
import { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-48 bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
        <span className="absolute top-2 right-2 bg-[var(--golden-amber)] text-white text-xs px-2 py-1 rounded-full capitalize">
          {product.type.replace("-", " ")}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[var(--dark-brown)] mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
        <div className="flex flex-wrap gap-1 mb-3">
          {product.benefits.slice(0, 2).map((benefit, index) => (
            <span key={index} className="text-xs bg-[var(--warm-cream)] text-[var(--olive-green)] px-2 py-1 rounded">
              {benefit}
            </span>
          ))}
        </div>
        <p className="text-xs text-gray-500">Available: {product.sizes.join(", ")}</p>
      </div>
    </div>
  );
}
