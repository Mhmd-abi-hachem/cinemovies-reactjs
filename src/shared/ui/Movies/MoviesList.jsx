import { Link } from "react-router-dom";
import { useRef } from "react";

import MoviesItem from "./MoviesItem";
import CarouselScrollButton from "../CarouselScrollButton";
import useCarouselScroll from "../../hooks/useCarouselScroll";

function MoviesList({ data, type = "movie" }) {
  const carouselRef = useRef(null);
  const { showLeftBtn, showRightBtn, scroll } = useCarouselScroll(
    data,
    carouselRef
  );

  return (
    <>
      {showLeftBtn && (
        <div className="hidden md:block absolute -left-6 lg:-left-10 top-1/2 -translate-y-3/4 z-10">
          <CarouselScrollButton
            icon="◀"
            scroll={scroll}
            scrollDirection={"left"}
          />
        </div>
      )}

      {/* movies list */}
      <div
        className="w-full overflow-x-auto overflow-y-hidden md:overflow-hidden"
        ref={carouselRef}
      >
        <div
          className="
            flex flex-row gap-4 sm:gap-6 md:gap-8 lg:gap-10
            p-2 pb-15 sm:p-4
           fadeIn-animation
            md:justify-start
            snap-x snap-mandatory  h-full
          "
        >
          {data?.slice(0, 15)?.map((movie) => (
            <Link
              to={`/${type}/${movie.id}`}
              key={movie.id}
              className="flex-shrink-0 snap-start"
            >
              <MoviesItem movie={movie} />
            </Link>
          ))}
        </div>
      </div>

      {showRightBtn && (
        <div className="hidden md:block absolute -right-6 lg:-right-10 top-1/2 -translate-y-3/4 z-10">
          <CarouselScrollButton
            icon="▶"
            scroll={scroll}
            scrollDirection={"right"}
          />
        </div>
      )}
    </>
  );
}

export default MoviesList;
