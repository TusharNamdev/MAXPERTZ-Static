import React from "react";

const WordExplorer = () => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
      <h2 className="text-lg font-bold text-blue-400">Correction (Noun)</h2>
      <p className="text-sm mt-2 text-gray-300">
        The story is about a city where we assume that a city known as
        <span className="text-white"> Loremville</span>.
      </p>
      <img
        src="https://images.unsplash.com/photo-1588072432836-e10032774350"
        alt="Word Explorer"
        className="rounded-md mt-3"
      />
      <p className="text-sm mt-2 text-gray-300">
        <strong>Synonyms:</strong> hustle, race, jog, step forward
      </p>
      <p className="text-sm text-gray-300">
        <strong>Antonyms:</strong> rest, stop, stay, backward
      </p>
    </div>
  );
};

export default WordExplorer;
