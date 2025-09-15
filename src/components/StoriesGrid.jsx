import React from "react";
import stories from "../data/stories";

const getStatusColor = (status) => {
  if (status === "New") return "bg-blue-500";
  if (status === "In Progress") return "bg-yellow-500";
  if (status === "Completed") return "bg-green-500";
  return "bg-gray-500";
};

export default function StoriesGrid() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 md:px-12">
      {stories.map((story, index) => (
        <div
          key={index}
          className="bg-purple-900/40 rounded-2xl p-4 shadow-lg hover:scale-105 transition-transform"
        >
          <img
            src={story.img}
            alt="Story"
            className="rounded-xl w-full h-40 object-cover"
          />
          <h3 className="mt-4 text-lg font-semibold">The Galactic Time Travelers</h3>
          <span
            className={`inline-block mt-2 px-3 py-1 rounded-xl text-sm font-medium ${getStatusColor(
              story.status
            )}`}
          >
            {story.status}
          </span>
        </div>
      ))}
    </section>
  );
}
