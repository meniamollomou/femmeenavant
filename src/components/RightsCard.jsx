// src/components/RightsCard.jsx
import React, { useState } from "react";

export default function RightsCard({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border rounded p-4 shadow-sm">
      <h3 className="font-medium text-lg">{item.title}</h3>
      <p className="text-sm text-gray-600 mt-1">{item.excerpt}</p>
      {open && <p className="mt-3 text-sm text-gray-700">{item.details}</p>}
      <button
        className="mt-3 text-sm underline"
        onClick={() => setOpen((s) => !s)}
      >
        {open ? "Show less" : "Learn more"}
      </button>
    </div>
  );
}
