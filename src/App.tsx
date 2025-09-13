import { Suspense } from "react";
import { routes } from "./routes";
import { RouterProvider } from "react-router";

function App() {
  return (
    <Suspense fallback={null}>
     <RouterProvider router={routes}/> 
    </Suspense>
  );
}

export default App;
