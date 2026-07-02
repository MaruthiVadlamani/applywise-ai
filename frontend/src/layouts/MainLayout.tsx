import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="container mx-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;