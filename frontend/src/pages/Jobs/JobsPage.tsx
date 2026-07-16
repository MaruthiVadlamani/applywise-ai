import { FormEvent, useState } from "react";
import { Briefcase, Trash2 } from "lucide-react";
import { toast } from "sonner";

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

  const {
    data: jobs = [],
    isLoading,
    isError,
  } = useJobDescriptions();

  const createMutation = useCreateJobDescription();
  const deleteMutation = useDeleteJobDescription();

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
    <div>
      <PageHeader
        title="Job Descriptions"
        description="Create and manage job descriptions for AI resume analysis."
      />

      <form
        onSubmit={handleSubmit}
        className="mb-8 space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
      >
        <Input
          required
          placeholder="Company Name"
          value={companyName}
          onChange={(event) => setCompanyName(event.target.value)}
        />

        <Input
          required
          placeholder="Job Title"
          value={jobTitle}
          onChange={(event) => setJobTitle(event.target.value)}
        />

        <textarea
          required
          className="min-h-40 w-full rounded-md border border-slate-700 bg-slate-950 p-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
          placeholder="Paste the job description..."
          value={descriptionText}
          onChange={(event) => setDescriptionText(event.target.value)}
        />

        <Button
          type="submit"
          className="bg-blue-600 text-white hover:bg-blue-700"
          disabled={
            !companyName.trim() ||
            !jobTitle.trim() ||
            !descriptionText.trim() ||
            createMutation.isPending
          }
        >
          {createMutation.isPending
            ? "Saving..."
            : "Create Job Description"}
        </Button>
      </form>

      {isLoading && (
        <p className="text-slate-400">
          Loading job descriptions...
        </p>
      )}

      {isError && (
        <p className="text-red-400">
          Failed to load job descriptions.
        </p>
      )}

      {!isLoading && !isError && jobs.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center">
          <Briefcase className="mx-auto mb-3 h-10 w-10 text-slate-500" />

          <p className="font-medium text-white">
            No job descriptions yet
          </p>
        </div>
      )}

      <div className="space-y-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-5"
          >
            <div className="mb-2 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-white">
                  {job.job_title}
                </h3>

                <p className="text-sm text-slate-400">
                  {job.company_name}
                </p>
              </div>

              <Button
                type="button"
                size="icon"
                className="bg-red-600 text-white hover:bg-red-700"
                onClick={() => handleDelete(job.id)}
                disabled={deleteMutation.isPending}
                aria-label={`Delete ${job.job_title}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <p className="whitespace-pre-wrap text-sm text-slate-300">
              {job.description_text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default JobsPage;