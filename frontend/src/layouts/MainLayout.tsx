import { Outlet } from "react-router-dom";

import AppSidebar from "@/components/AppSidebar";
import Navbar from "@/components/Navbar";

function MainLayout() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <AppSidebar />

      <main className="flex-1 p-6 md:p-8">
        <Navbar />
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;