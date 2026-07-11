import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-primary">
      <Sidebar />
      <main className="flex-1 p-8 lg:ml-72">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;