import React from "react";

function MovieDetailBackground({ details }) {
  const backgroundImageUrl =
    details.backdrop_path &&
    `https://image.tmdb.org/t/p/original${details.backdrop_path}`;

  return (
    <div className="relative w-full h-full">
      <img
        src={backgroundImageUrl}
        alt={`${details.title || details.name} background image`}
        className="absolute inset-0 object-cover w-full h-full z-0"
      />
      <div className="absolute inset-0 bg-black opacity-80 z-10"></div>
    </div>
  );
}

export default MovieDetailBackground;
