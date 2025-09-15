import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-gray-900 to-gray-800 shadow-md">
      <div className="text-xl font-bold flex items-center text-white gap-2">
        BrainyLingo
      </div>
      <ul className="hidden md:flex gap-6 text-gray-300">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/leaderboard">Leaderboard</Link></li>
        <li><Link to="/daily-quiz">Daily Quiz</Link></li>
        <li><Link to="/genres">Genre</Link></li>
        <li><Link to="/lost-city">Lost City</Link></li> {/* ✅ new page link */}
      </ul>
      <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full">
        Sign Out
      </button>
    </nav>
  );
};

export default Navbar;
