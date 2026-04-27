"use client";
import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#020617]/80 backdrop-blur sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-xl font-bold text-blue-500">
          FoodZone
        </h1>

        {/* DESKTOP MENU */}
        <nav className="space-x-6 hidden md:flex">
          <Link href="/">Home</Link>
          <Link href="/food">Food</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* ORDER BUTTON (DESKTOP) */}
          <button className="bg-blue-600 px-4 py-2 rounded-xl hidden md:block">
            Order Now
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-[#020617] border-t border-gray-800 px-4 py-4 space-y-4">

          <Link href="/" onClick={() => setMenuOpen(false)} className="block">
            Home
          </Link>

          <Link href="/food" onClick={() => setMenuOpen(false)} className="block">
            Food
          </Link>

          <Link href="/services" onClick={() => setMenuOpen(false)} className="block">
            Services
          </Link>

          <Link href="/contact" onClick={() => setMenuOpen(false)} className="block">
            Contact
          </Link>

          <button className="bg-blue-600 w-full py-2 rounded-xl">
            Order Now
          </button>
        </div>
      )}
    </header>
  );
}