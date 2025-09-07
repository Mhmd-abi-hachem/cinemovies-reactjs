import React from "react";

function CarouselScrollBtn({ scroll, scrollDirection, icon }) {
  return (
    <button
      onClick={() => scroll(scrollDirection)}
      className={
        "py-6 px-8  text-[#dbdbdbf0]  rounded-full z-10 glass-btn text-4xl"
      }
    >
      {icon}
    </button>
  );
}

export default CarouselScrollBtn;
