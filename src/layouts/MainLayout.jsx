import { Outlet } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import ScrollTop from "../components/common/ScrollTop";

function MainLayout() {
  return (
    <>
      <Navbar />

      <Outlet />

      <Footer />

      <ScrollTop />
    </>
  );
}

export default MainLayout;