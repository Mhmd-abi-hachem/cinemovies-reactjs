import React from "react";
import MoviesList from "./Movies/MoviesList";
import { useLazyLoader } from "../hooks/useLazyLoader";
import { useMovies } from "../hooks/useMovies";
import Spinner from "./Spinner";

function ReleasedMovies() {
  const { ref, isIntersecting } = useLazyLoader();
  const {
    movies: upcomingMovies,
    isLoading: isLoadingUpcoming,
    error,
  } = useMovies("movie/upcoming", isIntersecting);

  return (
    <section
      ref={ref}
      className="relative mt-20 sm:mt-22 lg:mt-24 min-h-[30rem] sm:min-h-[40rem] lg:min-h-[50rem] mb-14 sm:mb-7 md:mb-0"
      id="released-movies"
    >
      <h2 className="text-[2.6rem] sm:text-5xl lg:text-[4rem] text-[#F5F5F5] font-bold mt-4 sm:mt-8 mb-6 sm:mb-12 lg:mb-16 mx-2 sm:mx-4 fadeIn-animation">
        <span className="text-[#00E9D2]">Released</span> movies in 2025
      </h2>

      {isLoadingUpcoming ? (
        <div className="flex justify-center items-center h-[calc(100%-8rem)]">
          <Spinner />
        </div>
      ) : error ? (
        <div className="flex justify-center items-center h-full  text-[#F5F5F5] text-3xl">
          <p className="text-center mt-20">Error: {error}</p>
        </div>
      ) : (
        <MoviesList data={upcomingMovies} />
      )}
    </section>
  );
}

export default ReleasedMovies;
