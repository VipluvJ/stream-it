import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import Layout from "../Layout";
import Browser from "../components/Browser";

import "../App.css";
import Login from "../components/Login";

function App() {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "browser",
          element: <Browser />,
        },
        {
          path: "/",
          element: <Login />,
        },
      ],
    },
  ]);

  return (
    <>
      <div>
        {" "}
        <RouterProvider router={appRouter} />
      </div>
    </>
  );
}

export default App;
