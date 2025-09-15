import React from "react";

export default function Pagination() {
  return (
    <div className="flex justify-between items-center px-6 md:px-12 py-10">
      <button className="border border-cyan-400 px-4 py-2 rounded-xl hover:bg-cyan-400 hover:text-black transition">
        Previous
      </button>
      <button className="border border-cyan-400 px-4 py-2 rounded-xl hover:bg-cyan-400 hover:text-black transition">
        Next
      </button>
    </div>
  );
}
