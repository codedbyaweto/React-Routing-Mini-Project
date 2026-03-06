import type { RouteObject } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Error404 from "../pages/Error404";
import PortfolioLayout from "../layout/PortfolioLayout";
import Projects from "../pages/portfolio/Projects";
import Contact from "../pages/portfolio/Contact";
import Portfolio from "../pages/portfolio/Portfolio";

const routeConfig: RouteObject[] = [
  {
    path: "/",
    element: <PortfolioLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "portfolio",
        children: [
          {
            index: true,
            element: <Portfolio />,
          },
          {
            path: "projects",
            element: <Projects />,
          },
          {
            path: "contact",
            element: <Contact />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Error404 />,
  },
];

export default routeConfig;
