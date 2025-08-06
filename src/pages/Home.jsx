// src/pages/Home.jsx

import React from "react";

export default function Home() {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen px-6 md:px-12 py-10 space-y-24 font-sans">

      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-400 drop-shadow-lg">
          Welcome to Dr. Jagpreet's Research Lab
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          Advancing science through innovation and collaboration.
        </p>
      </section>

      {/* About Section */}
      <section className="text-center space-y-6">
        <h2 className="text-3xl font-bold text-indigo-300">About the Lab</h2>
        <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          Dr. Jagpreet's lab focuses on cutting-edge research in Artificial Intelligence and its
          applications in agriculture, healthcare, and society. Our mission is to bridge theory and
          real-world impact through dedicated research and teamwork.
        </p>
      </section>

      {/* News Section */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-indigo-300 text-center">Lab News</h2>
        <ul className="text-gray-300 max-w-2xl mx-auto list-disc list-inside space-y-2">
          s
        </ul>
      </section>

    </div>
  );
}

