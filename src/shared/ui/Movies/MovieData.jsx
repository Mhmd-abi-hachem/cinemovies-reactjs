import React from "react";
import { useMovie } from "../../hooks/useMovieDetails";
import { Link, useParams } from "react-router-dom";

import MovieOverview from "./MovieOverview";
import Button from "../Button";

function MovieData() {
  const { id, type } = useParams();
  const { movie: details } = useMovie(id, type);

  const title =
    type === "movie"
      ? details.original_title
      : details.name || "No Title Found";

  return (
    <div
      className="
        relative z-20 flex flex-col items-center justify-center
        h-full w-full
        px-4 sm:px-12 md:px-18
        text-center md:text-left
      "
    >
      <MovieOverview
        title={title}
        overview={details.overview}
        movieDetails={details}
      />

      <div className="flex justify-center md:justify-start items-center relative mt-8 py-12 ">
        <Link
          to={
            details.homepage
              ? `${details.homepage}`
              : `https://www.themoviedb.org/movie/${details.id}`
          }
          target="_blank"
        >
          <Button variation="primary" size="large">
            Visit Official Website
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default MovieData;
