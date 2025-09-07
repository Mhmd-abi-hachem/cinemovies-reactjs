import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { useSearch } from "../../context/SearchContext";
import SearchIconButton from "./SearchIconButton";

function SearchBar() {
  const { searchQuery, setSearchQuery } = useSearch();
  const navigate = useNavigate();
  const location = useLocation();

  function handleSearchChange(e) {
    const value = e.target.value;
    setSearchQuery(value);

    // Only navigate when user is typing and we're not on home page
    if (value.trim() && location.pathname !== "/") {
      navigate("/");
    }
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
  }

  return (
    <div className="w-full md:w-auto flex justify-center md:justify-start">
      <form
        className="relative w-full md:w-[28rem] lg:w-[34rem] search-form"
        onSubmit={handleSearchSubmit}
      >
        <input
          type="text"
          className="
            search-input
            w-full
            rounded-full "
          placeholder="Search for a movie..."
          value={searchQuery}
          onChange={handleSearchChange}
        />

        <SearchIconButton
          btnClassName={"absolute right-5 top-1/2 -translate-y-1/2"}
        />
      </form>
    </div>
  );
}

export default SearchBar;
