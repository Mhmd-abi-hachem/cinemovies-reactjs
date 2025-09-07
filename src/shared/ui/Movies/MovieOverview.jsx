import React from "react";
import MovieStats from "./MovieStats";
import MovieGenres from "./MovieGenres";
import MovieSubheader from "./MovieSubheader";

function MovieOverview({ title, overview, movieDetails }) {
  return (
    <div className="flex flex-col justify-center items-center gap-8 sm:gap-12 text-[#F5F5F5] w-full">
      <h1
        className="
          text-7xl  lg:text-8xl
          font-bold text-start w-full tracking-[0.3px]
        "
      >
        {title}
      </h1>

      <MovieSubheader movieDetails={movieDetails} />

      <p className="leading-relaxed  text-3xl  md:text-4xl  text-start w-full mt-2 mb-2 md:mt-0 ">
        {overview}
      </p>

      {/* duration value*/}

      <div className="flex mt-2 sm:flex-row gap-5 sm:gap-4 justify-start items-start sm:items-center text-start w-full ">
        <p className="text-3xl sm:text-2xl md:text-3xl lg:text-4xl">
          {movieDetails.runtime ? "Duration" : "Episodes"}
        </p>
        <p className="text-3xl  md:text-3xl lg:text-4xl text-[#dfaf11]">
          {movieDetails.runtime
            ? `${movieDetails.runtime} minutes`
            : movieDetails.number_of_episodes
            ? `${movieDetails.number_of_episodes} episodes`
            : "No duration listed"}
        </p>
      </div>
    </div>
  );
}

export default MovieOverview;
