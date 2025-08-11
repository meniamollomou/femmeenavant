// src/components/StoriesSection.jsx
import React from "react";
import stories from "../data/stories.json";
import StoryCard from "./StoryCard";

export default function StoriesSection() {
  return (
    <section id="stories" className="py-10 bg-gray-50">
      <div className="app-container">
        <h2 className="text-2xl font-semibold mb-4">Inspirational Stories</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {stories.map((s) => <StoryCard key={s.id} s={s} />)}
        </div>
      </div>
    </section>
  );
}
