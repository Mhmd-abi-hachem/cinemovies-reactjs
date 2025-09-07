import React from "react";

function MovieStats({ voteAverage, releaseDate }) {
  return (
    <div className=" w-full flex  gap-6 sm:gap-10 justify-between md:justify-start items-center text-[#F5F5F5]">
      <div>
        <p className="flex justify-center items-center gap-2 text-[2rem] sm:text-[2.5rem] md:text-[2.8rem]">
          {voteAverage ? voteAverage.toFixed(2) : "No rating"}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="#ffc400"
            viewBox="0 0 24 24"
            stroke="none"
            className="w-6 h-6 sm:w-10 sm:h-10 mt-[0.2rem] sm:mt-[0.4rem]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
            />
          </svg>
        </p>
      </div>

      <span className="hidden md:block text-2xl sm:text-3xl text-[#f5f5f5dc]">
        &bull;
      </span>

      <div>
        <p className="text-[1.7rem] sm:text-4xl text-[#999]">{releaseDate}</p>
      </div>
    </div>
  );
}

export default MovieStats;
