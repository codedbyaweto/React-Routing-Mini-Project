import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RoutesConfig from "../routes/Routes-config";

function RoutesRenderer() {
  const routes = createBrowserRouter(RoutesConfig);

  return <RouterProvider router={routes} />;
}

export default RoutesRenderer;
