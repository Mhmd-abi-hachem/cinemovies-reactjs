import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <section className="text-[#f5f5f5] px-6 sm:px-12 md:px-20 py-16 max-w-[120rem] mx-auto">
      <div className=" flex flex-col gap-4 md:gap-6 text-start mb-16">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
          About <span className="text-[#00E9D2]">CineMovies</span>
        </h1>
        <p className="text-3xl md:text-3xl lg:text-5xl text-[#b5b5b5] w-full mx-auto">
          Your one-stop hub for discovering movies, ratings, and production
          details — designed for movie lovers everywhere.
        </p>
      </div>

      {/* Mission */}
      <div className="mb-20 flex flex-col gap-2 md:gap-6 text-start">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-4">
          Our Mission
        </h2>
        <p className="text-3xl  lg:text-[2.2rem] text-[#b5b5b5] w-full mx-auto leading-14">
          CineMovies was built to make it easier for movie fans to explore
          films, dive into their stories, and discover the people and studios
          behind them. Our goal is to provide a clean, modern, and fast
          experience — without distractions.
        </p>
      </div>

      {/* Features */}
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 mb-20">
        <div className="flex flex-col gap-6 bg-[#333]/30 p-6 rounded-xl shadow-lg backdrop-blur-md text-center">
          <h3 className="text-4xl font-semibold mb-2">🎬 Movie Details</h3>
          <p className="text-3xl text-[#cfcfcf]">
            Ratings, release dates, genres, and everything you need in one
            place.
          </p>
        </div>
        <div className="flex flex-col gap-6 bg-[#333]/30 p-6 rounded-xl shadow-lg backdrop-blur-md text-center">
          <h3 className="text-4xl font-semibold mb-2">🏢 Behind the Scenes</h3>
          <p className="text-3xl text-[#cfcfcf]">
            Learn about the production companies who bring films to life.
          </p>
        </div>
        <div className="flex flex-col gap-6 bg-[#333]/30 p-6 rounded-xl shadow-lg backdrop-blur-md text-center">
          <h3 className="text-4xl font-semibold mb-2">🔍 Smart Search</h3>
          <p className="text-3xl text-[#cfcfcf]">
            Quickly find the movies you’re looking for with a powerful search
            tool.
          </p>
        </div>
        <div className="flex flex-col gap-6 bg-[#333]/30 p-6 rounded-xl shadow-2xl backdrop-blur-md text-center">
          <h3 className="text-4xl font-semibold mb-2">📱 Responsive Design</h3>
          <p className="text-3xl text-[#cfcfcf]">
            Enjoy CineMovies seamlessly across desktop, tablet, and mobile
            devices.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
