import React from "react";
import ModeButtons from "../components/ModeButtons";
import WordExplorer from "../components/WordExplorer";
import WordCard from "../components/WordCard";
import words from "../data/words";

const LostCity = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      

      {/* Hero Section */}
      <div className="text-center py-10">
        <h1 className="text-3xl md:text-4xl font-bold">
          The <span className="text-blue-400">Lost City</span> of{" "}
          <span className="text-purple-400">Future Earth</span>
        </h1>
      </div>

      {/* Mode Buttons */}
      <ModeButtons />

      {/* Instruction */}
      <p className="text-center mt-6 text-gray-300">
        Drag Pictures to the matching Words, light up correct pairs, shake for a retry
      </p>

      {/* Main Section */}
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Left Word Explorer */}
        <div className="md:col-span-1">
          <WordExplorer />
        </div>

        {/* Right Grid */}
        <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {words.map((word, index) => (
            <WordCard key={index} word={word} />
          ))}
        </div>
      </div>

      
    </div>
  );
};

export default LostCity;
