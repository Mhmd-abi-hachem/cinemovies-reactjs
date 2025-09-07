import React, { useState } from "react";
import { useLocation } from "react-router-dom";

import Logo from "./Logo";
import SearchBar from "./SearchBar";
import NavList from "./NavList";
import SearchIconButton from "./SearchIconButton";

function Navbar() {
  const location = useLocation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // scroll to a section (only for homepage)
  const handleNavClick = (id) => {
    if (location.pathname === "/") {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="w-full z-20">
      <nav className="flex items-center justify-between py-4 px-7 sm:px-8 md:px-15 md:py-7 mx-auto relative">
        <div className="flex justify-center items-center  ">
          <Logo />
        </div>

        <div className="hidden md:flex items-center justify-center ">
          <SearchBar />
        </div>

        {/* Desktop nav + search */}
        <div className="hidden md:flex items-center gap-8">
          <NavList handleNavClick={handleNavClick} />
        </div>

        {/* mobile search icon */}
        <div className="flex md:hidden justify-center items-center gap-x-6">
          <SearchIconButton
            onClick={() => setIsSearchOpen((isOpen) => !isOpen)}
          />
        </div>
      </nav>

      {/* mobile search bar*/}
      {isSearchOpen && (
        <div className="mt-6 px-4  md:hidden md:mt-0 animate-slideDown">
          <SearchBar />
        </div>
      )}
    </header>
  );
}

export default Navbar;
