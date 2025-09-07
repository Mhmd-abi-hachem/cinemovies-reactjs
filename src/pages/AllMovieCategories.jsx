import React from "react";

import PopularTv from "../shared/ui/PopularTv";
import { useSearch } from "../context/SearchContext";
import TrendingMovies from "../shared/ui/TrendingMovies";
import ReleasedMovies from "../shared/ui/ReleasedMovies";
import SearchedMovies from "../shared/ui/SearchedMoviesResult";

function AllMovieCategories() {
  const { searchQuery, searchedMovies, searchIsLoading } = useSearch();

  // render grid view for search results
  return searchQuery.length > 0 ? (
    <SearchedMovies
      searchedMovies={searchedMovies}
      searchIsLoading={searchIsLoading}
    />
  ) : (
    <>
      <TrendingMovies />
      <PopularTv />
      <ReleasedMovies />
    </>
  );
}
export default AllMovieCategories;
