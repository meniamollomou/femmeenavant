// src/components/StoryCard.jsx
import React from "react";

export default function StoryCard({ s }) {
  return (
    <div className="border rounded p-4">
      <h4 className="font-medium">{s.name}</h4>
      <p className="text-sm text-gray-600">{s.excerpt}</p>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-blue-600">Read more</summary>
        <p className="mt-2">{s.story}</p>
      </details>
    </div>
  );
}
