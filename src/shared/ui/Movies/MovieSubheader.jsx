import React from "react";
import MovieStats from "./MovieStats";
import MovieGenres from "./MovieGenres";

function MovieSubheader({ movieDetails }) {
  {
    /* Stats + Genres */
  }

  return (
    <div
      className="
          flex flex-col  sm:flex-row
          justify-between
          gap-6 sm:gap-0
          w-full
          pb-4 border-b border-[#666] px-8  md:px-8
        "
    >
      <MovieStats
        voteAverage={movieDetails.vote_average}
        releaseDate={movieDetails.release_date || movieDetails.first_air_date}
      />
      <MovieGenres genres={movieDetails.genres} />
    </div>
  );
}

export default MovieSubheader;
