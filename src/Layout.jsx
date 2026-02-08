import { Outlet } from "react-router-dom";
import Browser from "./components/Browser";
import Header from "./components/Header";
import Login from "./components/Login";
import { UseGetMoviesProvider } from "./contexts/UseGetMoviesProvider";

const Layout = () => {
  return (
    <>
      <Header />
      <UseGetMoviesProvider>
        <Outlet />
      </UseGetMoviesProvider>
    </>
  );
};

export default Layout;
