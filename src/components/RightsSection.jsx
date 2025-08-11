// src/components/RightsSection.jsx
import React from "react";
import rights from "../data/rights.json";
import RightsCard from "./RightsCard";

export default function RightsSection() {
  return (
    <section id="rights" className="py-10">
      <div className="app-container">
        <h2 className="text-2xl font-semibold mb-4">Know Your Rights</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {rights.map((r) => (
            <RightsCard key={r.id} item={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
