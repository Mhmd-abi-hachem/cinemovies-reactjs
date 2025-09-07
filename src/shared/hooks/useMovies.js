import React, { useEffect, useState } from "react";

export function useMovies(category, shouldFetch) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (shouldFetch && movies.length === 0) {
      setIsLoading(true);
      setError(null);

      async function getAllMovies() {
        try {
          const response = await fetch(
            `https://api.themoviedb.org/3/${category}?language=en-US`,
            {
              headers: {
                accept: "application/json",
                Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
              },
            }
          );

          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(
              errorData.status_message || "An error occurred while fetching."
            );
          }

          const categoryData = await response.json();
          setMovies(categoryData.results);
        } catch (err) {
          setError(err.message);
        } finally {
          setIsLoading(false);
        }
      }
      getAllMovies();
    }
  }, [category, shouldFetch, movies.length]);

  return { movies, isLoading, error };
}
