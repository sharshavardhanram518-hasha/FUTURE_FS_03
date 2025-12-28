import Link from "next/link";
import { products } from "../data/products";

export default function ProductsPage() {
  return (
    <div className="px-10 py-16">
      <h1 className="text-4xl font-bold mb-10">
        adidas <span className="text-green-500">Collection</span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="border rounded-xl p-6 hover:shadow-xl transition bg-white"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-contain mb-4"
            />
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="text-gray-500">{product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
