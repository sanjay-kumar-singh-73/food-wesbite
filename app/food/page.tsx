export default function FoodPage() {
  const foods = [
    {
      name: "Cheese Burger",
      price: "₹199",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    },
    {
      name: "Veg Pizza",
      price: "₹299",
      image:
        "https://images.unsplash.com/photo-1554433607-66b5efe9d304?w=800",
    },
    {
      name: "White Sauce Pasta",
      price: "₹249",
      image:
        "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800",
    },
    {
      name: "French Fries",
      price: "₹149",
      image:
        "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=800",
    },
    {
      name: "Sandwich",
      price: "₹179",
      image:
        "https://images.unsplash.com/photo-1554433607-66b5efe9d304?w=800",
    },
    {
      name: "Chocolate Shake",
      price: "₹129",
      image:
        "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800",
    },
    {
      name: "Paneer Tikka",
      price: "₹259",
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
    },
    {
      name: "Ice Cream",
      price: "₹99",
      image:
        "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800",
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 py-16">
      
      <h1 className="text-3xl font-bold mb-10 text-center">
        Our Menu
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {foods.map((item, i) => (
          <div
            key={i}
            className="bg-[#0f172a] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-40 w-full object-cover"
            />

            <div className="p-4">
              <h2 className="font-semibold text-lg">{item.name}</h2>
              <p className="text-blue-400 font-bold">{item.price}</p>
            </div>
          </div>
        ))}

      </div>
    </main>
  );
}