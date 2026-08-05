import {
  LogOut,
  Menu,
  Sparkles,
  UserCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

function Navbar() {
  const { user, logout } = useAuth();

  const firstName = user?.full_name?.split(" ")[0];

  return (
    <header className="mb-8 border-b border-slate-800 pb-5">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 md:hidden">
              <Sparkles className="h-5 w-5 text-white" />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold text-white sm:text-2xl">
                ApplyWise AI
              </h1>

              <p className="mt-1 hidden text-sm text-slate-400 sm:block">
                Analyze resumes, jobs, and AI-powered application insights.
              </p>
            </div>
          </div>
        </div>

        {user && (
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 sm:flex">
              <div className="rounded-full bg-slate-800 p-2">
                <UserCircle2 className="h-6 w-6 text-slate-300" />
              </div>

              <div className="max-w-48">
                <p className="truncate text-sm font-semibold text-white">
                  {user.full_name}
                </p>

                <p className="truncate text-xs text-slate-400">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900 sm:hidden">
              <span className="text-sm font-semibold text-white">
                {getInitials(user.full_name)}
              </span>
            </div>

            <Button
              type="button"
              onClick={logout}
              size="icon"
              className="h-10 w-10 bg-red-600/90 text-white hover:bg-red-600 sm:hidden"
              aria-label="Logout"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>

            <Button
              type="button"
              onClick={logout}
              className="hidden h-10 bg-red-600/90 px-4 text-white hover:bg-red-600 sm:inline-flex"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        )}
      </div>

      {user && (
        <p className="mt-3 text-sm text-slate-400 sm:hidden">
          Welcome back{firstName ? `, ${firstName}` : ""}.
        </p>
      )}
    </header>
  );
}

function getInitials(fullName: string) {
  const names = fullName.trim().split(/\s+/).filter(Boolean);

  if (names.length === 0) {
    return "U";
  }

  if (names.length === 1) {
    return names[0].charAt(0).toUpperCase();
  }

  return `${names[0].charAt(0)}${names[names.length - 1].charAt(
    0
  )}`.toUpperCase();
}

export default Navbar;