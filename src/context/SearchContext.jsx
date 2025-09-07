import React, { createContext, useContext, useState } from "react";
import { useDebouncedMovieSearch } from "../shared/hooks/useDebouncedMovieSearch";

const SearchContext = createContext();

function SearchProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState("");
  const { searchedMovies, searchIsLoading } =
    useDebouncedMovieSearch(searchQuery);

  return (
    <SearchContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        searchedMovies,
        searchIsLoading,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

// custom hook to consume the context in the components
function useSearch() {
  const context = useContext(SearchContext);
  if (context === undefined)
    throw new Error("SearchContext was used outside of the SearchProvider");
  return context;
}

export { SearchProvider, useSearch };
