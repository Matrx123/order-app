import { createBrowserRouter} from "react-router";
import Login from "../pages/login";
import Registration from "../pages/registration";

  export const routes = createBrowserRouter([
    {
      path: "/",
     element: <Registration /> 
    },
    {
      path: "/login",
      element: <Login />,
    },
  ]);
