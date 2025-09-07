import React from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../../context/SearchContext";

function Logo() {
  const { setSearchQuery } = useSearch();

  return (
    <div className="flex items-center justify-center  py-2">
      <Link to="/" className="" onClick={() => setSearchQuery("")}>
        <img src="logo.png" alt="CineMovies Logo" className="h-15 md:h-20" />
      </Link>
    </div>
  );
}

export default Logo;
