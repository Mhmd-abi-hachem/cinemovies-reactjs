import React from "react";
import { Link } from "react-router-dom";

function NavList({ handleNavClick }) {
  return (
    <ul
      className="
        flex flex-col md:flex-row justify-center items-center
        gap-6 md:gap-8
        text-[#F5F5F5]
        text-2xl md:text-[1.75rem] lg:text-3xl
      "
    >
      <li>
        <Link
          to="/#trending-movies"
          onClick={() => handleNavClick("trending-movies")}
          className="block py-2 md:py-0"
        >
          Movies
        </Link>
      </li>

      <li>
        <Link
          to="/#tv-shows"
          onClick={() => handleNavClick("tv-shows")}
          className="block py-2 md:py-0"
        >
          Tv Shows
        </Link>
      </li>

      <li>
        <Link
          to="/#released-movies"
          onClick={() => handleNavClick("released-movies")}
          className="block py-2 md:py-0"
        >
          Latest Releases
        </Link>
      </li>
    </ul>
  );
}

export default NavList;
