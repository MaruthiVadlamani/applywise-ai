import { FormEvent, useMemo, useState } from "react";
import {
  BookmarkCheck,
  ExternalLink,
  MapPin,
  Search,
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
        company_name: companyName,
        job_title: jobTitle,
        job_url: jobUrl || undefined,
        location: location || undefined,
        notes: notes || undefined,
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
    <div className="space-y-8">
      <PageHeader
        title="Saved Jobs"
        description="Save job opportunities and keep track of roles you want to apply for."
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
      >
        <div>
          <h2 className="text-lg font-semibold text-white">
            Add a job opportunity
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Store useful roles so you can revisit and apply later.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Input
            required
            placeholder="Company name"
            value={companyName}
            onChange={(event) => setCompanyName(event.target.value)}
          />

          <Input
            required
            placeholder="Job title"
            value={jobTitle}
            onChange={(event) => setJobTitle(event.target.value)}
          />

          <Input
            type="url"
            placeholder="Job URL (optional)"
            value={jobUrl}
            onChange={(event) => setJobUrl(event.target.value)}
          />

          <Input
            placeholder="Location (optional)"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          />
        </div>

        <textarea
          className="min-h-28 w-full rounded-md border border-slate-700 bg-slate-950 p-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
          placeholder="Notes (optional)"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />

        <Button
          type="submit"
          className="bg-blue-600 text-white hover:bg-blue-700"
          disabled={
            !companyName.trim() ||
            !jobTitle.trim() ||
            createMutation.isPending
          }
        >
          <BookmarkCheck className="mr-2 h-4 w-4" />

          {createMutation.isPending ? "Saving..." : "Save Job"}
        </Button>
      </form>

      <section>
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Your saved jobs
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Opportunities you want to review or apply for later.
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
                className="border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
              />
            </div>
          )}
        </div>

        {isLoading && (
          <div className="grid gap-5 lg:grid-cols-2">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="h-52 animate-pulse rounded-2xl bg-slate-900"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="rounded-xl border border-red-900/50 bg-red-950/30 p-6">
            <p className="font-medium text-red-300">
              Failed to load saved jobs.
            </p>

            <p className="mt-1 text-sm text-red-400">
              Check that the backend server is running and refresh the page.
            </p>
          </div>
        )}

        {!isLoading && !isError && savedJobs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800">
              <BookmarkCheck className="h-7 w-7 text-slate-400" />
            </div>

            <p className="text-lg font-semibold text-white">
              No saved jobs yet
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Save your first opportunity using the form above.
            </p>
          </div>
        )}

        {!isLoading &&
          !isError &&
          savedJobs.length > 0 &&
          filteredSavedJobs.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800">
                <Search className="h-7 w-7 text-slate-400" />
              </div>

              <p className="text-lg font-semibold text-white">
                No matching saved jobs found
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Try searching with a different title, company, location, or
                note.
              </p>
            </div>
          )}

        <div className="grid gap-5 lg:grid-cols-2">
          {filteredSavedJobs.map((savedJob) => (
            <article
              key={savedJob.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-slate-700"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {savedJob.job_title}
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    {savedJob.company_name}
                  </p>
                </div>

                <DeleteConfirmationDialog
                  title="Delete saved job?"
                  description={`This will permanently delete "${savedJob.job_title}" at ${savedJob.company_name}. This action cannot be undone.`}
                  onConfirm={() => handleDelete(savedJob.id)}
                  trigger={
                    <Button
                      type="button"
                      size="icon"
                      className="bg-red-600 text-white hover:bg-red-700"
                      disabled={deleteMutation.isPending}
                      aria-label={`Delete ${savedJob.job_title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  }
                />
              </div>

              {savedJob.location && (
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 text-slate-500" />
                  {savedJob.location}
                </div>
              )}

              {savedJob.notes && (
                <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-300">
                  {savedJob.notes}
                </p>
              )}

              {savedJob.job_url && (
                <a
                  href={savedJob.job_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
                >
                  View job posting
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default SavedJobsPage;