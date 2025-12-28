"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(savedOrders);
  }, []);

  // ❌ Delete ONE order
  const deleteOrder = (index: number) => {
    const updatedOrders = orders.filter(
      (_, i) => i !== index
    );
    setOrders(updatedOrders);
    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );
  };

  // 🗑️ Clear ALL orders
  const clearAllOrders = () => {
    localStorage.removeItem("orders");
    setOrders([]);
  };

  if (orders.length === 0) {
    return (
      <main className="p-10">
        <h1 className="text-3xl font-bold">
          Order History
        </h1>
        <p className="mt-4">No orders found.</p>
      </main>
    );
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Order History
      </h1>

      {/* CLEAR ALL BUTTON */}
      <button
        onClick={clearAllOrders}
        className="mb-6 px-4 py-2 bg-red-600 text-white rounded"
      >
        Clear All Orders
      </button>

      {/* ORDERS LIST */}
      {orders.map((order, index) => (
        <div
          key={index}
          className="border p-4 mb-4 rounded"
        >
          <p>
            <b>Order Date:</b>{" "}
            {new Date(order.date).toLocaleString()}
          </p>

          <p className="mt-2">
            <b>Items Ordered:</b>{" "}
            {order.items.length}
          </p>

          <ul className="list-disc ml-6 mt-2">
            {order.items.map((item: any) => (
              <li key={item.id}>
                {item.name} – {item.price}
              </li>
            ))}
          </ul>

          {/* DELETE SINGLE ORDER */}
          <button
            onClick={() => deleteOrder(index)}
            className="mt-4 px-4 py-2 bg-gray-800 text-white rounded"
          >
            Delete This Order
          </button>
        </div>
      ))}
    </main>
  );
}
