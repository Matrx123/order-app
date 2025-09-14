import { createBrowserRouter } from "react-router";
import Login from "../pages/login";
import Registration from "../pages/registration";
import Landing from "../pages/landing";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/register",
    element: <Registration />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);
