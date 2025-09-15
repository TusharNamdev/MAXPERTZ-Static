import React from "react";

const ModeButtons = () => {
  return (
    <div className="flex justify-center gap-6 mt-4">
      <button className="px-6 py-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full text-black font-semibold shadow-lg">
        Word Explorer
      </button>
      <button className="px-6 py-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full text-black font-semibold shadow-lg">
        Story Adventure
      </button>
      <button className="px-6 py-3 bg-gradient-to-r from-pink-400 to-red-400 rounded-full text-black font-semibold shadow-lg">
        Brain Quest
      </button>
    </div>
  );
};

export default ModeButtons;
