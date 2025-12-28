"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CollectionPage() {
  const [items, setItems] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem("collection") || "[]"));
  }, []);

  const toggleFavorite = (id: string) => {
    const updated = items.map((item) =>
      item.id === id
        ? { ...item, favorite: !item.favorite }
        : item
    );
    setItems(updated);
    localStorage.setItem("collection", JSON.stringify(updated));
  };

  const removeItem = (id: string) => {
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    localStorage.setItem("collection", JSON.stringify(updated));
  };

  if (items.length === 0) {
    return <p className="p-10">Your collection is empty.</p>;
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">My Collection</h1>

      {items.map((item) => (
        <div
          key={item.id}
          className="border p-4 mb-4 flex justify-between items-center"
        >
          <div>
            <h3 className="font-semibold">{item.name}</h3>
            <p>{item.price}</p>
          </div>

          <div className="flex gap-4">
            <button onClick={() => toggleFavorite(item.id)}>
              {item.favorite ? "❤️" : "🤍"}
            </button>

            <button
              onClick={() => removeItem(item.id)}
              className="text-red-600"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <button
        onClick={() => router.push("/checkout")}
        className="mt-6 px-6 py-3 bg-green-600 text-white rounded"
      >
        Order Now
      </button>
    </main>
  );
}
