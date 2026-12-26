import { Outlet } from "react-router";
import Header from "../components/header/Header";
import Sidebar from "../components/sidebar/Sidebar";

const DashboardLayout = () => {
  return (
    <section id="root" className="flex">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <Outlet />
      </div>
    </section>
  );
};

export default DashboardLayout;
