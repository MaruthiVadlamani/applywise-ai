import { FormEvent, useMemo, useState } from "react";
import {
  Briefcase,
  Building2,
  FileText,
  Search,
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

function JobsPage() {
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [descriptionText, setDescriptionText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await createMutation.mutateAsync({
        company_name: companyName,
        job_title: jobTitle,
        description_text: descriptionText,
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

  return (
    <div className="space-y-8">
      <PageHeader
        title="Job Descriptions"
        description="Create and manage job descriptions for AI resume analysis."
      />

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
      >
        <div className="mb-6 flex items-start gap-4">
          <div className="rounded-xl bg-blue-600/15 p-3">
            <Briefcase className="h-5 w-5 text-blue-400" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Add a job description
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Paste a role you want to compare against your resume.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Company name
            </label>

            <Input
              required
              placeholder="Example: OpenAI"
              value={companyName}
              onChange={(event) => setCompanyName(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Job title
            </label>

            <Input
              required
              placeholder="Example: Software Engineering Intern"
              value={jobTitle}
              onChange={(event) => setJobTitle(event.target.value)}
            />
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Job description
          </label>

          <textarea
            required
            className="min-h-48 w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm leading-6 text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
            placeholder="Paste the complete job description here..."
            value={descriptionText}
            onChange={(event) => setDescriptionText(event.target.value)}
          />
        </div>

        <Button
          type="submit"
          className="mt-5 bg-blue-600 text-white hover:bg-blue-700"
          disabled={
            !companyName.trim() ||
            !jobTitle.trim() ||
            !descriptionText.trim() ||
            createMutation.isPending
          }
        >
          <Briefcase className="mr-2 h-4 w-4" />

          {createMutation.isPending
            ? "Saving..."
            : "Create Job Description"}
        </Button>
      </form>

      <section>
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Your job descriptions
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Roles available for resume matching and AI analysis.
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
                className="border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
              />
            </div>
          )}
        </div>

        {isLoading && (
          <div className="space-y-4">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="h-48 animate-pulse rounded-2xl bg-slate-900"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="rounded-xl border border-red-900/50 bg-red-950/30 p-6">
            <p className="font-medium text-red-300">
              Failed to load job descriptions.
            </p>

            <p className="mt-1 text-sm text-red-400">
              Check that the backend server is running and refresh the page.
            </p>
          </div>
        )}

        {!isLoading && !isError && jobs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800">
              <Briefcase className="h-7 w-7 text-slate-400" />
            </div>

            <p className="text-lg font-semibold text-white">
              No job descriptions yet
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Add your first role using the form above.
            </p>
          </div>
        )}

        {!isLoading &&
          !isError &&
          jobs.length > 0 &&
          filteredJobs.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800">
                <Search className="h-7 w-7 text-slate-400" />
              </div>

              <p className="text-lg font-semibold text-white">
                No matching jobs found
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Try searching with a different job title, company, or skill.
              </p>
            </div>
          )}

        <div className="space-y-5">
          {filteredJobs.map((job) => (
            <article
              key={job.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-slate-700"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 gap-4">
                  <div className="rounded-xl bg-blue-600/15 p-3">
                    <Briefcase className="h-6 w-6 text-blue-400" />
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
                      className="bg-red-600 text-white hover:bg-red-700"
                      disabled={deleteMutation.isPending}
                      aria-label={`Delete ${job.job_title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  }
                />
              </div>

              <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                  {job.description_text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default JobsPage;