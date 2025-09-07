import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

function Footer() {
  return (
    <footer className="border-t border-dotted border-[#F5F5F5] z-100">
      <div
        className="
          grid grid-cols-1 md:grid-cols-2
          gap-8 md:gap-16
          items-start justify-between
          p-8 sm:p-12 md:px-15 md:py-10 md:pb-12
        "
      >
        <div className="flex  justify-center md:justify-start items-center">
          <Logo />
        </div>

        <div className="flex flex-col gap-10 md:gap-20 items-center md:items-end text-center md:text-right">
          <ul
            className="
              flex flex-col md:flex-row
              justify-center md:justify-end
              gap-6 md:gap-8
              text-[#F5F5F5]
              text-2xl md:text-[1.75rem] lg:text-3xl
            "
          >
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="#">Contact</Link>
            </li>
          </ul>

          {/* my copyright */}
          <div className="text-[#999] text-2xl md:text-[1.8rem]">
            <p>&copy; 2025. Designed and built by Mohamad Abi Hachem.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
