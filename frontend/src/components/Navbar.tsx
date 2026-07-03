function Navbar() {
  return (
    <header className="mb-8 flex items-center justify-between border-b border-slate-800 pb-4">
      <div>
        <h2 className="text-lg font-semibold text-white">ApplyWise AI</h2>
        <p className="text-sm text-slate-400">
          Analyze resumes, jobs, and AI match results.
        </p>
      </div>

      <div className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">
        Frontend MVP
      </div>
    </header>
  );
}

export default Navbar;