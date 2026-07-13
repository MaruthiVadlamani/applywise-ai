import { ChangeEvent, useState } from "react";
import { FileText, Trash2, Upload } from "lucide-react";

import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import {
  useDeleteResume,
  useResumes,
  useUploadResume,
} from "@/hooks/useResumes";

function ResumesPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const {
    data: resumes = [],
    isLoading,
    isError,
  } = useResumes();

  const uploadMutation = useUploadResume();
  const deleteMutation = useDeleteResume();

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setSelectedFile(file);
  }

  async function handleUpload() {
    if (!selectedFile) {
      return;
    }

    await uploadMutation.mutateAsync(selectedFile);
    setSelectedFile(null);
  }

  function handleDelete(resumeId: number) {
    deleteMutation.mutate(resumeId);
  }

  return (
    <div>
      <PageHeader
        title="Resumes"
        description="Upload and manage the resumes used for AI job analysis."
      />

      <section className="mb-8 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="mb-4 flex items-center gap-3">
          <Upload className="h-5 w-5 text-slate-400" />

          <div>
            <h2 className="font-semibold text-white">Upload resume</h2>
            <p className="text-sm text-slate-400">
              Select a PDF resume to extract and store its text.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="block w-full text-sm text-slate-400 file:mr-4 file:rounded-md file:border-0 file:bg-slate-800 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-slate-700"
          />

          <Button
            onClick={handleUpload}
            disabled={!selectedFile || uploadMutation.isPending}
          >
            {uploadMutation.isPending ? "Uploading..." : "Upload PDF"}
          </Button>
        </div>

        {uploadMutation.isError && (
          <p className="mt-3 text-sm text-red-400">
            Resume upload failed. Please try again.
          </p>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">
          Your resumes
        </h2>

        {isLoading && (
          <p className="text-slate-400">Loading resumes...</p>
        )}

        {isError && (
          <p className="text-red-400">Failed to load resumes.</p>
        )}

        {!isLoading && !isError && resumes.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center">
            <FileText className="mx-auto mb-3 h-10 w-10 text-slate-500" />
            <p className="font-medium text-white">No resumes uploaded</p>
            <p className="mt-1 text-sm text-slate-400">
              Upload your first PDF resume to get started.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-slate-800 p-3">
                  <FileText className="h-5 w-5 text-slate-300" />
                </div>

                <div>
                  <p className="font-medium text-white">{resume.filename}</p>
                  <p className="text-sm text-slate-400">
                    Resume ID: {resume.id}
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={() => handleDelete(resume.id)}
                disabled={deleteMutation.isPending}
                aria-label={`Delete ${resume.filename}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ResumesPage;