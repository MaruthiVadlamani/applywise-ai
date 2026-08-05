import { FormEvent, useMemo, useState } from "react";
import {
  BookmarkCheck,
  Briefcase,
  Building2,
  ExternalLink,
  Link2,
  MapPin,
  Search,
  StickyNote,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import DeleteConfirmationDialog from "@/components/DeleteConfirmationDialog";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useCreateSavedJob,
  useDeleteSavedJob,
  useSavedJobs,
} from "@/hooks/useSavedJobs";

function SavedJobsPage() {
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobUrl, setJobUrl] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: savedJobs = [],
    isLoading,
    isError,
  } = useSavedJobs();

  const createMutation = useCreateSavedJob();
  const deleteMutation = useDeleteSavedJob();

  const filteredSavedJobs = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    if (!normalizedSearchTerm) {
      return savedJobs;
    }

    return savedJobs.filter((savedJob) => {
      const searchableContent = [
        savedJob.job_title,
        savedJob.company_name,
        savedJob.location ?? "",
        savedJob.notes ?? "",
      ]
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(normalizedSearchTerm);
    });
  }, [savedJobs, searchTerm]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await createMutation.mutateAsync({
        company_name: companyName.trim(),
        job_title: jobTitle.trim(),
        job_url: jobUrl.trim() || undefined,
        location: location.trim() || undefined,
        notes: notes.trim() || undefined,
      });

      toast.success("Job saved successfully.");

      setCompanyName("");
      setJobTitle("");
      setJobUrl("");
      setLocation("");
      setNotes("");
    } catch {
      toast.error("Failed to save job.");
    }
  }

  async function handleDelete(savedJobId: number) {
    try {
      await deleteMutation.mutateAsync(savedJobId);
      toast.success("Saved job deleted successfully.");
    } catch {
      toast.error("Failed to delete saved job.");
    }
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <PageHeader
          title="Saved Jobs"
          description="Organize opportunities you want to revisit, analyze, or apply for later."
        />

        {!isLoading && !isError && savedJobs.length > 0 && (
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-900/50 bg-amber-950/30 px-4 py-2 text-sm font-medium text-amber-300">
            <BookmarkCheck className="h-4 w-4" />
            {savedJobs.length}{" "}
            {savedJobs.length === 1 ? "opportunity" : "opportunities"} saved
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-2xl border border-amber-900/40 bg-gradient-to-br from-amber-950/20 via-slate-900/70 to-slate-950"
      >
        <div className="border-b border-slate-800 p-6 sm:p-7">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-amber-500/15 p-3">
              <BookmarkCheck className="h-5 w-5 text-amber-400" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                Save a job opportunity
              </h2>

              <p className="mt-1 text-sm leading-6 text-slate-400">
                Store the role, company, location, posting link, and any notes
                you want to remember.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-5 p-6 sm:p-7">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="saved-company"
                className="text-sm font-medium text-slate-300"
              >
                Company name
              </label>

              <div className="relative">
                <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  id="saved-company"
                  required
                  placeholder="Example: Stripe"
                  value={companyName}
                  onChange={(event) => setCompanyName(event.target.value)}
                  className="h-11 border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="saved-title"
                className="text-sm font-medium text-slate-300"
              >
                Job title
              </label>

              <div className="relative">
                <Briefcase className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  id="saved-title"
                  required
                  placeholder="Example: Software Engineering Intern"
                  value={jobTitle}
                  onChange={(event) => setJobTitle(event.target.value)}
                  className="h-11 border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="saved-url"
                className="text-sm font-medium text-slate-300"
              >
                Job URL
              </label>

              <div className="relative">
                <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  id="saved-url"
                  type="url"
                  placeholder="https://company.com/jobs/..."
                  value={jobUrl}
                  onChange={(event) => setJobUrl(event.target.value)}
                  className="h-11 border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="saved-location"
                className="text-sm font-medium text-slate-300"
              >
                Location
              </label>

              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  id="saved-location"
                  placeholder="Example: Remote or Hyderabad"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  className="h-11 border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="saved-notes"
                className="text-sm font-medium text-slate-300"
              >
                Notes
              </label>

              <span className="text-xs text-slate-500">
                {notes.length.toLocaleString()} characters
              </span>
            </div>

            <textarea
              id="saved-notes"
              className="min-h-32 w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm leading-7 text-white outline-none transition placeholder:text-slate-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
              placeholder="Add application deadlines, referral details, important requirements, or anything else you want to remember..."
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <StickyNote className="h-4 w-4 text-amber-400" />
              Optional details can help you stay organized later.
            </div>

            <Button
              type="submit"
              className="h-11 bg-amber-600 px-5 text-white hover:bg-amber-700"
              disabled={
                !companyName.trim() ||
                !jobTitle.trim() ||
                createMutation.isPending
              }
            >
              <BookmarkCheck className="mr-2 h-4 w-4" />

              {createMutation.isPending
                ? "Saving opportunity..."
                : "Save Job"}
            </Button>
          </div>
        </div>
      </form>

      <section>
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Your saved opportunities
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Roles you plan to revisit, research, or apply for.
            </p>
          </div>

          {savedJobs.length > 0 && (
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

              <Input
                type="search"
                placeholder="Search title, company, location, or notes..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="h-11 border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
              />
            </div>
          )}
        </div>

        {searchTerm.trim() && !isLoading && !isError && (
          <p className="mb-4 text-sm text-slate-400">
            {filteredSavedJobs.length}{" "}
            {filteredSavedJobs.length === 1 ? "result" : "results"} found
          </p>
        )}

        {isLoading && (
          <div className="grid gap-5 lg:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-2xl bg-slate-900"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="rounded-2xl border border-red-900/50 bg-red-950/30 p-7">
            <p className="font-semibold text-red-300">
              Failed to load saved jobs.
            </p>

            <p className="mt-2 text-sm leading-6 text-red-400">
              Refresh the page. The backend may be waking up after a period of
              inactivity.
            </p>
          </div>
        )}

        {!isLoading && !isError && savedJobs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/15">
              <BookmarkCheck className="h-8 w-8 text-amber-400" />
            </div>

            <p className="text-lg font-semibold text-white">
              No saved opportunities yet
            </p>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              Save your first opportunity above so you can revisit the role,
              review your notes, and apply later.
            </p>
          </div>
        )}

        {!isLoading &&
          !isError &&
          savedJobs.length > 0 &&
          filteredSavedJobs.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800">
                <Search className="h-8 w-8 text-slate-400" />
              </div>

              <p className="text-lg font-semibold text-white">
                No matching saved jobs
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Try searching with another title, company, location, or note.
              </p>
            </div>
          )}

        <div className="grid gap-5 lg:grid-cols-2">
          {filteredSavedJobs.map((savedJob) => (
            <article
              key={savedJob.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 transition duration-200 hover:-translate-y-1 hover:border-slate-700 hover:bg-slate-900 hover:shadow-xl hover:shadow-slate-950/30"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 p-6">
                <div className="flex min-w-0 gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-lg font-bold text-amber-300">
                    {getCompanyInitial(savedJob.company_name)}
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold text-white">
                      {savedJob.job_title}
                    </h2>

                    <p className="mt-1 inline-flex items-center gap-2 text-sm text-slate-400">
                      <Building2 className="h-4 w-4" />
                      {savedJob.company_name}
                    </p>
                  </div>
                </div>

                <DeleteConfirmationDialog
                  title="Delete saved job?"
                  description={`This will permanently delete "${savedJob.job_title}" at ${savedJob.company_name}. This action cannot be undone.`}
                  onConfirm={() => handleDelete(savedJob.id)}
                  trigger={
                    <Button
                      type="button"
                      size="icon"
                      className="shrink-0 bg-red-600/90 text-white hover:bg-red-600"
                      disabled={deleteMutation.isPending}
                      aria-label={`Delete ${savedJob.job_title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  }
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                {savedJob.location && (
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-sm text-slate-300">
                    <MapPin className="h-4 w-4 text-slate-500" />
                    {savedJob.location}
                  </div>
                )}

                {savedJob.notes ? (
                  <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                    <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                      {savedJob.notes}
                    </p>
                  </div>
                ) : (
                  <p className="mt-5 text-sm italic text-slate-500">
                    No notes added for this opportunity.
                  </p>
                )}

                <div className="mt-auto pt-6">
                  {savedJob.job_url ? (
                    <a
                      href={savedJob.job_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-amber-600 px-4 text-sm font-medium text-white transition hover:bg-amber-700"
                    >
                      View job posting
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm text-slate-500">
                      <Link2 className="h-4 w-4" />
                      No job link provided
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function getCompanyInitial(companyName: string) {
  const normalizedCompanyName = companyName.trim();

  if (!normalizedCompanyName) {
    return "?";
  }

  return normalizedCompanyName.charAt(0).toUpperCase();
}

export default SavedJobsPage;