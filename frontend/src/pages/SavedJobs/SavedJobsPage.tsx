import { FormEvent, useState } from "react";
import { BookmarkCheck, ExternalLink, MapPin, Trash2 } from "lucide-react";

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

  const {
    data: savedJobs = [],
    isLoading,
    isError,
  } = useSavedJobs();

  const createMutation = useCreateSavedJob();
  const deleteMutation = useDeleteSavedJob();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await createMutation.mutateAsync({
      company_name: companyName,
      job_title: jobTitle,
      job_url: jobUrl || undefined,
      location: location || undefined,
      notes: notes || undefined,
    });

    setCompanyName("");
    setJobTitle("");
    setJobUrl("");
    setLocation("");
    setNotes("");
  }

  return (
    <div>
      <PageHeader
        title="Saved Jobs"
        description="Save job opportunities and keep track of roles you want to apply for."
      />

      <form
        onSubmit={handleSubmit}
        className="mb-8 space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
      >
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
          className="min-h-28 w-full rounded-md border border-slate-700 bg-slate-950 p-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-slate-500"
          placeholder="Notes (optional)"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />

        {createMutation.isError && (
          <p className="text-sm text-red-400">
            Failed to save the job. Please try again.
          </p>
        )}

        <Button
          type="submit"
          disabled={
            !companyName.trim() ||
            !jobTitle.trim() ||
            createMutation.isPending
          }
        >
          {createMutation.isPending ? "Saving..." : "Save Job"}
        </Button>
      </form>

      {isLoading && (
        <p className="text-slate-400">Loading saved jobs...</p>
      )}

      {isError && (
        <p className="text-red-400">Failed to load saved jobs.</p>
      )}

      {!isLoading && !isError && savedJobs.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center">
          <BookmarkCheck className="mx-auto mb-3 h-10 w-10 text-slate-500" />

          <p className="font-medium text-white">No saved jobs yet</p>

          <p className="mt-1 text-sm text-slate-400">
            Save your first opportunity using the form above.
          </p>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        {savedJobs.map((savedJob) => (
          <article
            key={savedJob.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-6"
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

              <Button
                type="button"
                variant="outline"
                size="icon"
                disabled={deleteMutation.isPending}
                onClick={() => deleteMutation.mutate(savedJob.id)}
                aria-label={`Delete ${savedJob.job_title}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            {savedJob.location && (
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">
                <MapPin className="h-4 w-4 text-slate-500" />
                {savedJob.location}
              </div>
            )}

            {savedJob.notes && (
              <p className="mt-4 whitespace-pre-wrap text-sm text-slate-300">
                {savedJob.notes}
              </p>
            )}

            {savedJob.job_url && (
              <a
                href={savedJob.job_url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300"
              >
                View job posting
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default SavedJobsPage;