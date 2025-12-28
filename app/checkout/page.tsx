"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const [items, setItems] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const collection =
      JSON.parse(localStorage.getItem("collection") || "[]");
    setItems(collection);
  }, []);

  const placeOrder = () => {
    const orders =
      JSON.parse(localStorage.getItem("orders") || "[]");

    orders.push({
      items: items,
      date: new Date().toISOString(),
    });

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("collection");

    router.push("/thank-you");
  };

  if (items.length === 0) {
    return (
      <p className="p-10 text-center">
        No products in checkout.
      </p>
    );
  }

  return (
    <main className="min-h-screen bg-white p-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Checkout
        </h1>

        {/* SHOW ORDERED PRODUCTS */}
        {items.map((item, index) => (
          <div
            key={index}
            className="border p-4 mb-4 flex justify-between"
          >
            <div>
              <h2 className="font-semibold">{item.name}</h2>
              <p className="text-gray-600">{item.price}</p>
            </div>
          </div>
        ))}

        {/* PLACE ORDER */}
        <button
          onClick={placeOrder}
          className="mt-6 px-6 py-3 bg-black text-white rounded hover:bg-green-500"
        >
          Place Order
        </button>
      </div>
    </main>
  );
}
