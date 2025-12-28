"use client";

import { useParams, useRouter } from "next/navigation";
import { products } from "../../data/products";
import { useState, useEffect } from "react";

export default function ProductDetails() {
  const params = useParams();
  const router = useRouter();

  const product = products.find((p) => p.id === params.id);

  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const existing =
      JSON.parse(localStorage.getItem("collection") || "[]");

    const found = existing.find(
      (item: any) => item.id === product?.id
    );

    if (found?.favorite) {
      setIsFavorite(true);
    }
  }, [product]);

  if (!product) {
    return <p className="p-10">Product not found</p>;
  }

  const addToCollection = () => {
    const existing =
      JSON.parse(localStorage.getItem("collection") || "[]");

    const alreadyAdded = existing.find(
      (item: any) => item.id === product.id
    );

    if (!alreadyAdded) {
      existing.push({ ...product, favorite: true });
    }

    localStorage.setItem("collection", JSON.stringify(existing));
    setIsFavorite(true);
    router.push("/collection");
  };

  return (
    <main className="min-h-screen bg-[#F7F4EF] p-10">
<div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-lg p-8">

    
        {/* IMAGE */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full object-contain"
        />

        {/* DETAILS */}
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="mt-4 text-gray-600">{product.description}</p>

          <div className="mt-4 space-y-1">
            <p><b>Category:</b> {product.category}</p>
            <p><b>Color:</b> {product.color}</p>
            <p><b>Technology:</b> {product.technology}</p>
            <p><b>Ideal For:</b> {product.idealFor}</p>
            <p><b>Rating:</b> ⭐ {product.rating}</p>
          </div>

          <p className="mt-4 text-2xl font-semibold">
            {product.price}
          </p>

          {/* BUTTONS */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={addToCollection}
              className="px-6 py-3 bg-black text-white rounded hover:bg-green-500"
            >
              Add to My Collection
            </button>

            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="text-3xl"
              title="Mark as Favorite"
            >
              {isFavorite ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
