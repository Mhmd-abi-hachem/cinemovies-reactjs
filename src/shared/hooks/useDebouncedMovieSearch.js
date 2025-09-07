import React, { useEffect, useState } from "react";

export function useDebouncedMovieSearch(searchQuery) {
  const [searchedMovies, setSearchedMovies] = useState([]);
  const [searchIsLoading, setSearchIsLoading] = useState(false);

  // debounce search query to prevent excessive API calls
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      async function getSearchedMovies() {
        if (searchQuery.length > 0) {
          setSearchIsLoading(true);
          try {
            const response = await fetch(
              `https://api.themoviedb.org/3/search/movie?query=${searchQuery}&language=en-US&page=1`,
              {
                headers: {
                  accept: "application/json",
                  Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY} `,
                },
              }
            );

            const data = await response.json();
            setSearchedMovies(data.results);
          } catch (err) {
            console.error(err.message);
          } finally {
            setSearchIsLoading(false);
          }
        } else {
          setSearchedMovies([]);
        }
      }
      getSearchedMovies();
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);
  return { searchedMovies, searchIsLoading };
}
