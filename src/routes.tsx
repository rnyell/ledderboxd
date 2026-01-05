import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";

import * as Layouts from "./layouts";
import * as Pages from "./pages";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layouts.Root />}>
      <Route index element={<Pages.HomePage />} />
      <Route path="movie/:id" element={<Pages.MovieDetailsPage />} />
      <Route path="search" element={<Pages.Search />} />
      <Route path="profile" element={<div>profile</div>} />
    </Route>
  )
);
