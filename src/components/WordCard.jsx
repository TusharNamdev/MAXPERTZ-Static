import React from "react";

const WordCard = ({ word }) => {
  return (
    <div className="bg-gray-800 p-2 rounded-lg shadow-lg hover:scale-105 transform transition">
      <img src={word.image} alt={word.title} className="rounded-md" />
      <p className="text-xs mt-2 text-gray-300">{word.description}</p>
    </div>
  );
};

export default WordCard;
