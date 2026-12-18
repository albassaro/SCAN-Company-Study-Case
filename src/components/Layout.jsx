import {Outlet} from "react-router";

import global from "../styles/globalStyles.module.scss";
import Footer from "./Footer";
import Header from "./Header";


function Layout() {
  return (
    <>
      <Header />
      <main className={global.main}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default Layout;
