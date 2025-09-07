import React from "react";

import MoviesList from "./Movies/MoviesList";
import { useMovies } from "../hooks/useMovies";
import { useLazyLoader } from "../hooks/useLazyLoader";
import Spinner from "./Spinner";

function PopularTv() {
  const { ref, isIntersecting } = useLazyLoader();
  const {
    movies: popularTvShows,
    isLoading: isLoadingTvShows,
    error,
  } = useMovies("tv/popular", isIntersecting);

  return (
    <section
      ref={ref}
      className="relative mt-20 sm:mt-22 lg:mt-24 min-h-[30rem] sm:min-h-[40rem] lg:min-h-[50rem]"
      id="tv-shows"
    >
      <h2 className="text-[2.6rem] sm:text-5xl lg:text-[4rem] text-[#F5F5F5] font-bold mt-4 sm:mt-8 mb-6 sm:mb-12 lg:mb-16 mx-2 sm:mx-4 fadeIn-animation">
        <span className="text-[#00E9D2]">Popular</span> tv shows
      </h2>

      {isLoadingTvShows ? (
        <div
          className="flex justify-center items-center h-[calc(100%-8rem)]"
          ref={ref}
        >
          <Spinner />
        </div>
      ) : error ? (
        <div className="flex justify-center items-center h-full  text-[#F5F5F5] text-3xl">
          <p className="text-center mt-20">Error: {error}</p>
        </div>
      ) : (
        <MoviesList data={popularTvShows} type="tv" />
      )}
    </section>
  );
}

export default PopularTv;
