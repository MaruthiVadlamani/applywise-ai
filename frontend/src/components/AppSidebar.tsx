import { NavLink } from "react-router-dom";
import {
  BarChart3,
  BookmarkCheck,
  Briefcase,
  FileText,
  Sparkles,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", path: "/", icon: BarChart3 },
  { label: "Resumes", path: "/resumes", icon: FileText },
  { label: "Jobs", path: "/jobs", icon: Briefcase },
  { label: "AI Analysis", path: "/analysis", icon: Sparkles },
  { label: "Saved Jobs", path: "/saved-jobs", icon: BookmarkCheck },
];

function AppSidebar() {
  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-slate-800 bg-slate-950 px-4 py-6 md:flex md:flex-col">
      <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
          <Sparkles className="h-5 w-5 text-white" />
        </div>

        <h1 className="text-xl font-bold text-white">
          ApplyWise AI
        </h1>

        <p className="mt-1 text-sm leading-5 text-slate-400">
          Resume intelligence platform
        </p>
      </div>

      <div className="mb-3 px-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          Workspace
        </p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                [
                  "group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={[
                      "flex h-9 w-9 items-center justify-center rounded-lg transition",
                      isActive
                        ? "bg-white/15"
                        : "bg-slate-900 text-slate-400 group-hover:bg-slate-800 group-hover:text-white",
                    ].join(" ")}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="flex-1">
                    {item.label}
                  </span>

                  <span
                    className={[
                      "h-2 w-2 rounded-full transition",
                      isActive
                        ? "bg-white"
                        : "bg-transparent group-hover:bg-slate-600",
                    ].join(" ")}
                  />
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto rounded-xl border border-slate-800 bg-slate-900/50 p-4">
        <p className="text-sm font-medium text-white">
          Application workspace
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-400">
          Upload resumes, compare roles, and improve your job applications.
        </p>
      </div>
    </aside>
  );
}

export default AppSidebar;