import { FormEvent, useMemo, useState } from "react";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  FileText,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import DeleteConfirmationDialog from "@/components/DeleteConfirmationDialog";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useCreateJobDescription,
  useDeleteJobDescription,
  useJobDescriptions,
} from "@/hooks/useJobDescriptions";

const DESCRIPTION_PREVIEW_LENGTH = 520;

function JobsPage() {
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [descriptionText, setDescriptionText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedJobIds, setExpandedJobIds] = useState<number[]>([]);

  const {
    data: jobs = [],
    isLoading,
    isError,
  } = useJobDescriptions();

  const createMutation = useCreateJobDescription();
  const deleteMutation = useDeleteJobDescription();

  const filteredJobs = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    if (!normalizedSearchTerm) {
      return jobs;
    }

    return jobs.filter((job) => {
      const searchableContent = [
        job.job_title,
        job.company_name,
        job.description_text,
      ]
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(normalizedSearchTerm);
    });
  }, [jobs, searchTerm]);

  const descriptionCharacterCount = descriptionText.length;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await createMutation.mutateAsync({
        company_name: companyName.trim(),
        job_title: jobTitle.trim(),
        description_text: descriptionText.trim(),
      });

      toast.success("Job description created successfully.");

      setCompanyName("");
      setJobTitle("");
      setDescriptionText("");
    } catch {
      toast.error("Failed to create job description.");
    }
  }

  async function handleDelete(jobId: number) {
    try {
      await deleteMutation.mutateAsync(jobId);
      toast.success("Job description deleted successfully.");
    } catch {
      toast.error("Failed to delete job description.");
    }
  }

  function toggleExpandedJob(jobId: number) {
    setExpandedJobIds((currentIds) =>
      currentIds.includes(jobId)
        ? currentIds.filter((id) => id !== jobId)
        : [...currentIds, jobId]
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <PageHeader
          title="Job Descriptions"
          description="Save target roles and compare them against your resumes with AI."
        />

        {!isLoading && !isError && jobs.length > 0 && (
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-900/50 bg-blue-950/30 px-4 py-2 text-sm font-medium text-blue-300">
            <Briefcase className="h-4 w-4" />
            {jobs.length} {jobs.length === 1 ? "role" : "roles"} available
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-2xl border border-blue-900/40 bg-gradient-to-br from-blue-950/30 via-slate-900/70 to-slate-950"
      >
        <div className="border-b border-slate-800 p-6 sm:p-7">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-blue-600/15 p-3">
              <Briefcase className="h-5 w-5 text-blue-400" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                Add a target role
              </h2>

              <p className="mt-1 text-sm leading-6 text-slate-400">
                Paste a complete job description to generate more accurate
                match scores, ATS feedback, and skill-gap insights.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-5 p-6 sm:p-7">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="company-name"
                className="text-sm font-medium text-slate-300"
              >
                Company name
              </label>

              <div className="relative">
                <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  id="company-name"
                  required
                  placeholder="Example: OpenAI"
                  value={companyName}
                  onChange={(event) => setCompanyName(event.target.value)}
                  className="h-11 border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="job-title"
                className="text-sm font-medium text-slate-300"
              >
                Job title
              </label>

              <div className="relative">
                <Briefcase className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  id="job-title"
                  required
                  placeholder="Example: Software Engineering Intern"
                  value={jobTitle}
                  onChange={(event) => setJobTitle(event.target.value)}
                  className="h-11 border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="job-description"
                className="text-sm font-medium text-slate-300"
              >
                Job description
              </label>

              <span className="text-xs text-slate-500">
                {descriptionCharacterCount.toLocaleString()} characters
              </span>
            </div>

            <textarea
              id="job-description"
              required
              className="min-h-56 w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm leading-7 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
              placeholder="Paste the complete responsibilities, requirements, preferred qualifications, and technologies here..."
              value={descriptionText}
              onChange={(event) => setDescriptionText(event.target.value)}
            />
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Sparkles className="h-4 w-4 text-blue-400" />
              More complete descriptions produce more useful AI feedback.
            </div>

            <Button
              type="submit"
              className="h-11 bg-blue-600 px-5 text-white hover:bg-blue-700"
              disabled={
                !companyName.trim() ||
                !jobTitle.trim() ||
                !descriptionText.trim() ||
                createMutation.isPending
              }
            >
              <Briefcase className="mr-2 h-4 w-4" />

              {createMutation.isPending
                ? "Saving role..."
                : "Create Job Description"}
            </Button>
          </div>
        </div>
      </form>

      <section>
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Your target roles
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Job descriptions available for resume matching and AI analysis.
            </p>
          </div>

          {jobs.length > 0 && (
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

              <Input
                type="search"
                placeholder="Search jobs, companies, or skills..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="h-11 border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
              />
            </div>
          )}
        </div>

        {searchTerm.trim() && !isLoading && !isError && (
          <p className="mb-4 text-sm text-slate-400">
            {filteredJobs.length}{" "}
            {filteredJobs.length === 1 ? "result" : "results"} found
          </p>
        )}

        {isLoading && (
          <div className="space-y-5">
            {Array.from({ length: 2 }).map((_, index) => (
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
              Failed to load job descriptions.
            </p>

            <p className="mt-2 text-sm leading-6 text-red-400">
              Refresh the page. The backend may be waking up after a period of
              inactivity.
            </p>
          </div>
        )}

        {!isLoading && !isError && jobs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800">
              <Briefcase className="h-8 w-8 text-slate-400" />
            </div>

            <p className="text-lg font-semibold text-white">
              No job descriptions yet
            </p>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              Add your first target role above, then compare it against one of
              your uploaded resumes.
            </p>
          </div>
        )}

        {!isLoading &&
          !isError &&
          jobs.length > 0 &&
          filteredJobs.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800">
                <Search className="h-8 w-8 text-slate-400" />
              </div>

              <p className="text-lg font-semibold text-white">
                No matching roles
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Try searching with another job title, company, or skill.
              </p>
            </div>
          )}

        <div className="space-y-5">
          {filteredJobs.map((job) => {
            const isExpanded = expandedJobIds.includes(job.id);
            const shouldTruncate =
              job.description_text.length > DESCRIPTION_PREVIEW_LENGTH;

            const displayedDescription =
              shouldTruncate && !isExpanded
                ? `${job.description_text.slice(
                    0,
                    DESCRIPTION_PREVIEW_LENGTH
                  )}...`
                : job.description_text;

            return (
              <article
                key={job.id}
                className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 transition duration-200 hover:-translate-y-0.5 hover:border-slate-700 hover:bg-slate-900 hover:shadow-xl hover:shadow-slate-950/30"
              >
                <div className="flex flex-col gap-5 border-b border-slate-800 p-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 text-lg font-bold text-blue-300">
                      {getCompanyInitial(job.company_name)}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-white">
                        {job.job_title}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                        <span className="inline-flex items-center gap-2">
                          <Building2 className="h-4 w-4" />
                          {job.company_name}
                        </span>

                        <span className="inline-flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          Job #{job.id}
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Ready for analysis
                        </span>
                      </div>
                    </div>
                  </div>

                  <DeleteConfirmationDialog
                    title="Delete job description?"
                    description={`This will permanently delete "${job.job_title}" at ${job.company_name}. This action cannot be undone.`}
                    onConfirm={() => handleDelete(job.id)}
                    trigger={
                      <Button
                        type="button"
                        size="icon"
                        className="bg-red-600/90 text-white hover:bg-red-600"
                        disabled={deleteMutation.isPending}
                        aria-label={`Delete ${job.job_title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    }
                  />
                </div>

                <div className="p-6">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-5">
                    <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                      {displayedDescription}
                    </p>

                    {shouldTruncate && (
                      <button
                        type="button"
                        onClick={() => toggleExpandedJob(job.id)}
                        className="mt-4 text-sm font-medium text-blue-400 transition hover:text-blue-300"
                      >
                        {isExpanded
                          ? "Show less"
                          : "Read full description"}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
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

export default JobsPage;