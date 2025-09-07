import React from "react";
import { Link } from "react-router-dom";

function MoviesItem({ movie }) {
  const title = movie.original_title || movie.name || "Untitled";
  const movieImage = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "no-image.jpg";

  return (
    <div
      className="
        cursor-pointer
        w-[12rem] h-[20rem]   /* mobile */
        sm:w-[15rem] sm:h-[28rem] /* tablet */
        md:w-[19rem] md:h-[36rem] /* desktop */
        flex-shrink-0 rounded-lg
        hover:-translate-y-3 md:hover:-translate-y-5
        transition-transform duration-300 flex flex-col gap-5 md:gap-10
      "
    >
      <div className="w-full hover:shadow-xl transition-shadow duration-500">
        <img
          src={movieImage}
          alt={`${title} image`}
          className="object-cover rounded-xl w-full h-full"
        />
      </div>

      <div className="flex flex-col justify-between w-full h-full text-[#F5F5F5]">
        <h3
          className="
            truncate
            text-[1.7rem] sm:text-3xl 
           md:text-[2rem]
            font-semibold
            px-2 sm:px-3 md:px-[0.8rem]
          "
        >
          {title}
        </h3>
      </div>
    </div>
  );
}

export default MoviesItem;
