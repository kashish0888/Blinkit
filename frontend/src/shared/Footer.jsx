import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-300 text-white py-6 mt-10">
      <div className="container mx-auto text-center">
        <p className="text-sm">© 2025 Blinkit Demo. All rights reserved.</p>

        <div className="flex justify-center space-x-6 mt-4">
          <a href="/about" className="hover:text-yellow-400">About</a>
          <a href="/contact" className="hover:text-yellow-400">Contact</a>
          <a href="/privacy" className="hover:text-yellow-400">Privacy Policy</a>
        </div>

        <div className="flex justify-center space-x-4 mt-4">
          {/* Simple emojis for now; can replace with icons */}
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-400">📘</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-sky-400">🐦</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-400">📸</a>
        </div>
      </div>
    </footer>
  );
}
