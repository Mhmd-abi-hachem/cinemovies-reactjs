import React from "react";

function MovieGenres({ genres }) {
  return (
    <div className="text-[#F5F5F5] flex justify-end items-center w-full">
      {genres && (
        <ul
          className="
            flex flex-wrap gap-5 sm:gap-4
            justify-center md:justify-end
            w-full 
          "
        >
          {genres.map((genre) => (
            <li
              key={genre.id}
              className="
                text-xl  md:text-2xl
                rounded-full px-3 py-1
                border border-[#F5F5F5]/30
                bg-[#333] bg-opacity-20
                backdrop-filter backdrop-blur-lg
                whitespace-nowrap text-center md:px-4
              "
            >
              {genre.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MovieGenres;
