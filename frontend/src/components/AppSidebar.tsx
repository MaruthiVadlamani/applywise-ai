import { NavLink } from "react-router-dom";
import {
  BarChart3,
  Briefcase,
  FileText,
  Sparkles,
  BookmarkCheck,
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
    <aside className="hidden min-h-screen w-64 border-r border-slate-800 bg-slate-950 px-4 py-6 md:block">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-white">ApplyWise AI</h1>
        <p className="text-sm text-slate-400">Resume intelligence platform</p>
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
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default AppSidebar;