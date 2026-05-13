import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";
import NeedsPage from "../pages/NeedsPage";
import BookSelectPage from "../pages/BookSelectPage";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/">
        <Route index element={<HomePage />} />
        <Route path="/needs" element={<NeedsPage />} />
        <Route path="/recommendation" element={<BookSelectPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />}></Route>
    </Routes>
  );
};

export default AppRouter;
