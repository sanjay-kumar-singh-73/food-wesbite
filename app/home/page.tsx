export default function Home() {
  const foods = [
    {
      name: "Burger",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    },
    {
      name: "Pizza",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    },
    {
      name: "Pasta",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    },
  ];

  return (
    <main>
      {/* HERO */}
      <section className="text-center py-20 px-4 bg-linear-to-r from-[#020617] to-[#0f172a]">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Delicious Food Delivered Fast 🍔
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Fresh, tasty and affordable meals at your doorstep.
        </p>

        <button className="mt-6 bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition">
          Explore Menu
        </button>
      </section>

      {/* FOOD CARDS */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-8">
        {foods.map((item, i) => (
          <div
            key={i}
            className="bg-[#0f172a] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-52 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-gray-400 text-sm">
                Tasty and fresh {item.name} for you.
              </p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}