export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO SECTION */}
      <section
        className="min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('/shoe1.jpg')",
        }}
      >
        <div className="text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold">
            adidas <span className="text-green-400">Neo Motion</span>
          </h1>

          <p className="mt-4 text-gray-300 text-lg max-w-xl mx-auto">
            A futuristic AI-powered redesign of the adidas sportswear experience.
          </p>

          <a
            href="#collection"
            className="inline-block mt-8 px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-green-400 transition"
          >
            Explore Collection
          </a>
        </div>
      </section>

      {/* COLLECTION SECTION */}
      <section
        id="collection"
        className="min-h-screen bg-white text-black py-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">
            adidas <span className="text-green-500">Collection</span>
          </h2>

          <p className="mt-4 text-gray-600 text-center max-w-xl mx-auto">
            Explore AI-inspired performance footwear designed for speed and comfort.
          </p>

          {/* PRODUCT GRID */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

            {/* PRODUCT CARD */}
            <div className="border rounded-lg p-6 text-center hover:shadow-lg transition">
              <img
                src="/shoe1.jpg"
                alt="Adidas Ultra Boost AI"
                className="h-40 w-full object-contain mb-4"
              />
              <h3 className="font-semibold text-lg">Adidas Ultra Boost AI</h3>
              <p className="text-gray-600 mt-2">₹18,999</p>
            </div>

            {/* PRODUCT CARD */}
            <div className="border rounded-lg p-6 text-center hover:shadow-lg transition">
              <img
                src="/shoe2.jpg"
                alt="Adidas Neo Runner"
                className="h-40 w-full object-contain mb-4"
              />
              <h3 className="font-semibold text-lg">Adidas Neo Runner</h3>
              <p className="text-gray-600 mt-2">₹12,499</p>
            </div>

            {/* PRODUCT CARD */}
            <div className="border rounded-lg p-6 text-center hover:shadow-lg transition">
              <img
                src="/shoe3.jpg"
                alt="Adidas Motion Pro"
                className="h-40 w-full object-contain mb-4"
              />
              <h3 className="font-semibold text-lg">Adidas Motion Pro</h3>
              <p className="text-gray-600 mt-2">₹15,999</p>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
