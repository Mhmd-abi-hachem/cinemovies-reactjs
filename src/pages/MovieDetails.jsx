import React from "react";
import { useParams } from "react-router-dom";

import Spinner from "../shared/ui/Spinner";
import { useMovie } from "../shared/hooks/useMovieDetails";
import MovieData from "../shared/ui/Movies/MovieData";
import MovieCompaniesContainer from "../shared/ui/Movies/MovieCompaniesContainer";
import MovieDetailBackground from "../shared/ui/Movies/MovieDetailBackground";

function MovieDetails() {
  const { id, type } = useParams();
  const { movie: details, isLoading } = useMovie(id, type);

  if (isLoading) {
    return (
      <div className="max-w-screen min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!details) {
    return (
      <div className="h-full flex justify-center items-center text-3xl ">
        <p>Movie not found.</p>
      </div>
    );
  }

  return (
    <div className="relative w-screen min-h-screen">
      <div className="absolute inset-0 min-h-screen">
        <MovieDetailBackground details={details} />
      </div>

      {/* Content */}
      <div className="relative z-20">
        <div
          className="
          relative z-10
          grid grid-cols-1 lg:grid-cols-20
          gap-6 lg:gap-12
          w-full min-h-screen
          px-6 sm:px-8 md:px-12 lg:px-14
          py-12
        "
        >
          <div className="order-2 lg:order-1  lg:col-span-9">
            <MovieCompaniesContainer details={details} />
          </div>

          <div className="order-1 lg:order-2  lg:col-span-11">
            <MovieData />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
