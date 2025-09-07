import React from "react";

import NotFoundTvAnimation from "../shared/ui/NotFoundTvAnimation";
import { useNavigate } from "react-router-dom";
import Button from "../shared/ui/Button";

function PageNotFound() {
  const navigate = useNavigate();
  const moveBack = () => navigate(-1);

  return (
    <section className="p-6 sm:p-12 md:p-20 relative flex flex-col items-center">
      <div className="absolute top-6 left-6 sm:top-10 sm:left-10">
        <Button size="medium" variation="primary" onClick={moveBack}>
          <span className="mb-2 sm:mb-0 text-3xl "> &larr;</span> Go back
        </Button>
      </div>

      <div className="main_wrapper flex flex-col items-center gap-4 md:gap-20">
        <h1 className="text-5xl  md:text-7xl text-[#f5f5f5] text-center   tracking-wider  px-4 leading-17 sm:leading-12">
          Oops! Page not found.
        </h1>

        {/* tv animation */}
        <NotFoundTvAnimation />
      </div>
    </section>
  );
}

export default PageNotFound;
