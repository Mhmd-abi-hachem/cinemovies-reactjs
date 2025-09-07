import React from "react";

function Button({ children, size = "medium", variation = "primary", onClick }) {
  const variationClass =
    variation === "primary"
      ? " text-[#f5f5f5] shadow-2xl bg-gradient-to-r from-[#0fa3a3] to-[#1C6E66] "
      : "border text-[#f5f5f5] border-2 border-[#0fa3a3] hover:bg-[#0fa3a3] hover:text-[#f5f5f5]";

  const sizeClass =
    size === "medium"
      ? "text-xl md:text-4xl px-5 py-3"
      : " text[1.7rem]  md:text-4xl  px-5 py-4";

  return (
    <button
      className={` ${variationClass} ${sizeClass} cursor-pointer rounded-lg  hover:scale-102  active:scale-105 transition-all durartion-300`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
