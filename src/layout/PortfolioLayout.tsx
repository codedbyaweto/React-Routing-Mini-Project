import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function PortfolioLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default PortfolioLayout;
