import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="mb-8 flex items-center justify-between border-b border-slate-800 pb-4">
      <div>
        <h2 className="text-lg font-semibold text-white">ApplyWise AI</h2>
        <p className="text-sm text-slate-400">
          Analyze resumes, jobs, and AI match results.
        </p>
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <div className="text-right">
            <p className="text-sm font-medium text-white">{user.full_name}</p>
            <p className="text-xs text-slate-400">{user.email}</p>
          </div>
        )}

        <Button variant="outline" onClick={logout}>
          Logout
        </Button>
      </div>
    </header>
  );
}

export default Navbar;