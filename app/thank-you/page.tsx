import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="max-w-2xl text-center bg-white rounded-2xl shadow-2xl p-10">

        {/* ICON */}
        <div className="text-green-500 text-6xl mb-4">✓</div>

        {/* TITLE */}
        <h1 className="text-4xl font-extrabold text-black">
          Thank You for Your Order!
        </h1>

        {/* SUBTEXT */}
        <p className="mt-4 text-gray-600 text-lg">
          Your order has been placed successfully.  
          We’re excited to be part of your performance journey.
        </p>

        {/* AI BRAND MESSAGE */}
        <p className="mt-2 text-gray-500">
          This AI-powered adidas Neo Motion experience is designed to inspire
          speed, comfort, and innovation.
        </p>

        {/* ACTION BUTTONS */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/products"
            className="px-6 py-3 rounded-full bg-black text-white font-semibold hover:bg-green-500 transition"
          >
            Continue Exploring Collection
          </Link>

          <Link
            href="/orders"
            className="px-6 py-3 rounded-full border border-black text-black font-semibold hover:bg-black hover:text-white transition"
          >
            View Order History
          </Link>
        </div>

        {/* FOOTER TEXT */}
        <p className="mt-8 text-sm text-gray-400">
          © 2025 adidas Neo Motion · AI Concept Redesign
        </p>
      </div>
    </main>
  );
}
