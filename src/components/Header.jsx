// src/components/Header.jsx
import React from "react";

export default function Header() {
  return (
    <header className="py-6 border-b">
      <div className="app-container flex items-center justify-between">
        <h1 className="text-2xl font-semibold">FemmeEnAvant</h1>
        <nav className="space-x-4">
          <a href="#" className="hover:underline">Home</a>
          <a href="#rights" className="hover:underline">Rights</a>
          <a href="#stories" className="hover:underline">Stories</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </div>
    </header>
  );
}
