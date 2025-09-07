import React from "react";
import MovieProductionCompanies from "./MovieProductionCompanies";

function MovieCompaniesContainer({ details }) {
  return (
    <div
      className="
        flex flex-col  sm:flex-row
        justify-center items-center sm:items-end
        w-full
         sm:px-6 
        mb-8 lg:mb-0
       md:items-end  md:h-full
      "
    >
      {details.production_companies && details.production_companies[0] && (
        <MovieProductionCompanies companies={details.production_companies} />
      )}
    </div>
  );
}

export default MovieCompaniesContainer;
