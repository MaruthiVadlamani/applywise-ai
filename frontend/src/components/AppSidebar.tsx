import {
  BarChart3,
  BookmarkCheck,
  Briefcase,
  FileText,
  Sparkles,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/", icon: BarChart3 },
  { label: "Resumes", path: "/resumes", icon: FileText },
  { label: "Jobs", path: "/jobs", icon: Briefcase },
  { label: "AI Analysis", path: "/analysis", icon: Sparkles },
  {
    label: "Saved Jobs",
    path: "/saved-jobs",
    icon: BookmarkCheck,
  },
];

function AppSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-slate-800 bg-slate-950 px-4 py-5 md:flex">
      <div className="mb-8 overflow-hidden rounded-2xl border border-blue-900/40 bg-gradient-to-br from-blue-950/50 via-slate-900 to-slate-950 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-950/40">
            <Sparkles className="h-5 w-5 text-white" />
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold text-white">
              ApplyWise AI
            </h1>

            <p className="truncate text-xs text-slate-400">
              Resume intelligence platform
            </p>
          </div>
        </div>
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
                  "group flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "border-blue-500/30 bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                    : "border-transparent text-slate-400 hover:border-slate-800 hover:bg-slate-900 hover:text-white",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={[
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition",
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-slate-900 text-slate-500 group-hover:bg-slate-800 group-hover:text-white",
                    ].join(" ")}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="flex-1">{item.label}</span>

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

      <div className="mt-auto rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-blue-400" />

          <p className="text-sm font-medium text-white">
            Application workspace
          </p>
        </div>

        <p className="text-xs leading-5 text-slate-400">
          Upload resumes, compare roles, and improve your job applications
          with AI-powered insights.
        </p>
      </div>
    </aside>
  );
}

export default AppSidebar;