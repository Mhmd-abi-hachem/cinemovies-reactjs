import React from "react";

import MoviesList from "./Movies/MoviesList";
import { useMovies } from "../hooks/useMovies";
import Spinner from "./Spinner";

function TrendingMovies() {
  const {
    movies: trendingMovies,
    isLoading: isLoadingTrendingMovies,
    error,
  } = useMovies("trending/movie/day", true);

  return (
    <section
      className="relative mt-12 sm:mt-16 lg:mt-24 min-h-[30rem] sm:min-h-[40rem] lg:min-h-[50rem]"
      id="trending-movies"
    >
      <h2 className="text-[2.6rem]  sm:text-5xl lg:text-[4rem] text-[#F5F5F5] font-bold mt-4 sm:mt-8 mb-6 sm:mb-12 lg:mb-16 mx-2 sm:mx-4 fadeIn-animation">
        <span className="text-[#00E9D2]">Trending</span> movies
      </h2>

      {isLoadingTrendingMovies ? (
        <div className="flex justify-center items-center h-[calc(100%-8rem)]">
          <Spinner />
        </div>
      ) : error ? (
        <div className="flex justify-center items-center h-full  text-[#F5F5F5] text-3xl">
          <p className="text-center mt-20">Error: {error}</p>
        </div>
      ) : (
        <MoviesList data={trendingMovies} />
      )}
    </section>
  );
}

export default TrendingMovies;
