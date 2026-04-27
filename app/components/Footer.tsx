"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-gray-800 mt-16">

      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-4">

        {/* LOGO + ABOUT */}
        <div>
          <h2 className="text-2xl font-bold text-blue-500 mb-3">
            FoodZone
          </h2>
          <p className="text-gray-400 text-sm">
            Delivering delicious food at your doorstep with speed, quality, and
            trust. Enjoy your favorite meals anytime.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>
              <Link href="/" className="hover:text-blue-400">Home</Link>
            </li>
            <li>
              <Link href="/food" className="hover:text-blue-400">Menu</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-blue-400">Services</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-400">Contact</Link>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>📍 Lucknow, India</li>
            <li>📞 +91 98765 43210</li>
            <li>📧 support@foodzone.com</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="font-semibold mb-4">Follow Us</h3>

          <div className="flex space-x-4">

            <a href="#" className="bg-[#0f172a] p-3 rounded-full hover:bg-blue-600 transition">
              👍
            </a>

            <a href="#" className="bg-[#0f172a] p-3 rounded-full hover:bg-blue-600 transition">
              📸
            </a>

            <a href="#" className="bg-[#0f172a] p-3 rounded-full hover:bg-blue-600 transition">
              🐦
            </a>

          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800 text-center py-6 text-gray-500 text-sm">
        © 2026 FoodZone. All rights reserved.
      </div>

    </footer>
  );
}