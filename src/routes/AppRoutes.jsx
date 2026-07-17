import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import LandingPage from "../pages/LandingPage";
import Home from "../pages/Home";
import MovieDetails from "../pages/MovieDetails";
import Download from "../pages/Download";
import Favorites from "../pages/Favorites";
import About from "../pages/About";
import Contact from "../pages/Contact";
import BugReport from "../pages/BugReport";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>

      <Route
        path="/"
        element={<LandingPage />}
      />

      <Route element={<MainLayout />}>
        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/movie/:id"
          element={<MovieDetails />}
        />

        <Route
          path="/download/:id"
          element={<Download />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/bug-report"
          element={<BugReport />}
        />
      </Route>

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}

export default AppRoutes;