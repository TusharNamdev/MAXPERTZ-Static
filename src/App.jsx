import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LostCity from "./pages/LostCity";
import Leaderboard from "./pages/Leaderboard";
import Genres from "./pages/Genres";
import DailyQuiz from "./pages/DailyQuiz";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lost-city" element={<LostCity />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/genres" element={<Genres />} />
        <Route path="/daily-quiz" element={<DailyQuiz />} />
      </Routes>
    </Router>
  );
}

export default App;
