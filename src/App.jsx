import React, { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { SearchProvider } from "./context/SearchContext";
import SpinnerFullPage from "./shared/ui/SpinnerFullPage";

const AllMovieCategories = lazy(() => import("./pages/AllMovieCategories"));
const MovieDetails = lazy(() => import("./pages/MovieDetails"));
const About = lazy(() => import("./pages/About"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
const AppLayout = lazy(() => import("./layout/AppLayout"));

function App() {
  return (
    <BrowserRouter>
      <SearchProvider>
        <Suspense fallback={<SpinnerFullPage />}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<AllMovieCategories />} />
              <Route path="/:type/:id" element={<MovieDetails />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<PageNotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </SearchProvider>
    </BrowserRouter>
  );
}

export default App;
