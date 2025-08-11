// src/components/QuoteSection.jsx
import React from "react";

export default function QuoteSection() {
  const quote = "“Empowered women empower women.” — FemmeEnAvant";
  return (
    <section className="py-8">
      <div className="app-container text-center">
        <div className="inline-block bg-white p-6 rounded shadow">
          <p className="italic">{quote}</p>
        </div>
      </div>
    </section>
  );
}
