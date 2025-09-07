import React from "react";

function SearchIconButton({ onClick, btnClassName }) {
  return (
    <button
      onClick={onClick}
      className={` text-[#f5f5f5] flex items-center justify-center ${btnClassName}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="#f5f5f5"
        className="w-9 h-9 md:w-[2.4rem] md:h-[2.4rem]"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m21 21-5.197-5.197m0 0A7.5 7.5 0 0 1 5.25 10.5a7.5 7.5 0 0 1 15 0Z"
        />
      </svg>
    </button>
  );
}

export default SearchIconButton;
