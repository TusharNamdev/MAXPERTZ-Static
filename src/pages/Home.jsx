import React from "react";
import Hero from "../components/Hero";
import StoriesGrid from "../components/StoriesGrid";
import Pagination from "../components/Pagination";

export default function Home() {
  return (
    <>
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      <Hero />
      <StoriesGrid />
      <Pagination />
      </div>
    </>
  );
}
