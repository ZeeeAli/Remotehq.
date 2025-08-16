
import type { RouteObject } from "react-router-dom";
import Home from "../pages/home/page";
import Jobs from "../pages/jobs/page";
import Companies from "../pages/companies/page";
import About from "../pages/about/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/jobs",
    element: <Jobs />,
  },
  {
    path: "/companies",
    element: <Companies />,
  },
  {
    path: "/about",
    element: <About />,
  },
];

export default routes;
