import React from "react";
import { FaRegCircle, FaTasks, FaCheckCircle } from "react-icons/fa";
import { MdClearAll } from "react-icons/md";

export default function Hero() {
  return (
    <section
      className="relative text-center py-12 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1614851099511-2c7aeb06b0d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      

      {/* Content */}
      <div className="relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
          Science Fiction Stories
        </h2>

        {/* Status Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {/* New */}
          <span className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-full shadow-md">
            <FaRegCircle className="text-white" /> New
          </span>

          {/* In Progress */}
          <span className="flex items-center gap-2 px-5 py-2 bg-yellow-500 text-white rounded-full shadow-md">
            <FaTasks className="text-white" /> In Progress
          </span>

          {/* Completed */}
          <span className="flex items-center gap-2 px-5 py-2 bg-green-500 text-white rounded-full shadow-md">
            <FaCheckCircle className="text-white" /> Completed
          </span>

          {/* Clear All */}
          <button className="flex items-center gap-2 px-5 py-2 bg-cyan-400 text-black rounded-full shadow-md">
            <MdClearAll className="text-black" /> Clear All
          </button>
        </div>
      </div>
    </section>
  );
}
