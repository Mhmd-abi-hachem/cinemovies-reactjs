import React from "react";

function MovieProductionCompanies({ companies }) {
  return (
    <div className="text-[#f5f5f5] flex flex-col gap-2 items-start w-full p-4  md:px-0">
      <>
        <h2 className="text-[1.6rem] sm:text-3xl font-light py-4 sm:py-8 px-2 sm:px-4 text-start">
          Production Companies
        </h2>

        <div className="w-full overflow-x-auto">
          <div
            className="
              flex  sm:flex-row
              justify-center items-center
              rounded-xl  md:overflow-hidden 
              bg-[#333]/20 backdrop-blur-lg shadow-lg
              divide-x sm:divide-y-0 sm:divide-x divide-gray-600
              p-1  sm:py-3
              w-full min-w-max
            "
          >
            {companies.map(
              (company) =>
                company.logo_path && (
                  <div
                    key={company.id}
                    className="flex flex-1 flex-col justify-center items-center transition-colors duration-200 gap-3 sm:gap-6 px-2 sm:px-3 text-center"
                  >
                    <img
                      alt={`${company.name} logo`}
                      src={`https://image.tmdb.org/t/p/original${company.logo_path}`}
                      className="object-contain invert brightness-100 h-10 sm:h-14 md:h-16 max-w-[8rem] sm:max-w-[12rem] opacity-80 "
                    />

                    <p className="text-[1rem] sm:text-base md:text-[1.35rem] text-center break-words">
                      {company.name}
                    </p>
                  </div>
                )
            )}
          </div>
        </div>
      </>
    </div>
  );
}

export default MovieProductionCompanies;
