import { LogOut, UserCircle2 } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="mb-8 flex items-center justify-between border-b border-slate-800 pb-5">
      <div>
        <h1 className="text-2xl font-bold text-white">
          ApplyWise AI
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Analyze resumes, jobs, and AI match results.
        </p>
      </div>

      {user && (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2">
            <div className="rounded-full bg-slate-800 p-2">
              <UserCircle2 className="h-8 w-8 text-slate-300" />
            </div>

            <div>
              <p className="font-semibold text-white">
                {user.full_name}
              </p>

              <p className="text-xs text-slate-400">
                {user.email}
              </p>
            </div>
          </div>

          <Button
            onClick={logout}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      )}
    </header>
  );
}

export default Navbar;