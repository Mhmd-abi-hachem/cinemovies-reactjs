import React from "react";
import { Link } from "react-router-dom";

import MoviesItem from "./Movies/MoviesItem";
import Spinner from "./Spinner";
import { useSearch } from "../../context/SearchContext";
import Button from "./Button";

function SearchedMovies({ searchedMovies, searchIsLoading }) {
  const { setSearchQuery } = useSearch();

  if (searchIsLoading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!searchedMovies || searchedMovies.length === 0) {
    return (
      <div className="flex flex-col gap-12 sm:gap-15 md:gap-20 justify-center min-h-screen items-center text-gray-400 mt-16">
        <p className="text-center text-4xl md:text-5xl leading-14">
          No movies found. Please try a different search.
        </p>
        <Link to="/">
          <Button
            variation="primary"
            size="large"
            onClick={() => setSearchQuery("")}
          >
            Return to Home
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <section className=" mx-auto px-2 sm:px-4 mb-16 sm:mb-24 md:mb-32">
      <h2 className="text-3xl md:text-4xl  lg:text-6xl text-[#F5F5F5] font-bold my-10 mb-15 md:mb-24">
        Search Results
      </h2>

      <div className="grid justify-center items-center grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-16">
        {searchedMovies.map((movie) => (
          <Link to={`/movie/${movie.id}`} key={movie.id}>
            <MoviesItem movie={movie} />
          </Link>
        ))}
      </div>
    </section>
  );
}

export default SearchedMovies;
