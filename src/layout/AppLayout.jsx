import React from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "../shared/ui/Navbar";
import Footer from "../shared/ui/Footer";
import Background from "../shared/ui/Background";

function AppLayout() {
  const location = useLocation();
  const isMovieDetailsPage =
    location.pathname.includes("/movie/") || location.pathname.includes("/tv/");

  return (
    <>
      <Navbar />
      <main
        className={`relative w-full ${
          isMovieDetailsPage
            ? "w-full flex-grow overflow-hidden p-0"
            : " px-4 sm:px-8 lg:px-24 py-6 lg:py-8 "
        } mx-auto`}
      >
        {isMovieDetailsPage ? (
          <Background>
            <Outlet />
          </Background>
        ) : (
          <div className="max-w-[120rem] mx-auto">
            <Background>
              <Outlet />
            </Background>
          </div>
        )}
      </main>
      {!isMovieDetailsPage && <Footer />}
    </>
  );
}

export default AppLayout;
