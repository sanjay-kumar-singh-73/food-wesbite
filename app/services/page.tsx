export default function Services() {
  const services = [
    {
      title: "Fast Delivery",
      desc: "Get your favorite meals delivered hot and fresh at your doorstep in just 30 minutes.",
      image:
        "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=800",
    },
    {
      title: "Quality Food",
      desc: "We use only fresh ingredients and maintain top hygiene standards for the best taste.",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    },
    {
      title: "Easy Payment",
      desc: "Multiple secure payment options including UPI, Cards, and Cash on Delivery.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 py-16">

      {/* TITLE */}
      <h1 className="text-3xl md:text-4xl font-bold mb-12 text-center">
        Our Services
      </h1>

      {/* SERVICES */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

        {services.map((item, i) => (
          <div
            key={i}
            className="bg-[#0f172a] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
          >

            {/* IMAGE */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-cover"
            />

            {/* CONTENT */}
            <div className="p-6 text-center">
              <h2 className="text-xl font-semibold mb-2">
                {item.title}
              </h2>
              <p className="text-gray-400 text-sm">
                {item.desc}
              </p>
            </div>

          </div>
        ))}

      </div>

    </main>
  );
}