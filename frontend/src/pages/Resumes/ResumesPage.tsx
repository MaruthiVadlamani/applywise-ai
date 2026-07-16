import {
  ChangeEvent,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  FileCheck2,
  FileText,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";

import DeleteConfirmationDialog from "@/components/DeleteConfirmationDialog";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useDeleteResume,
  useResumes,
  useUploadResume,
} from "@/hooks/useResumes";

function ResumesPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const {
    data: resumes = [],
    isLoading,
    isError,
  } = useResumes();

  const uploadMutation = useUploadResume();
  const deleteMutation = useDeleteResume();

  const filteredResumes = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    if (!normalizedSearchTerm) {
      return resumes;
    }

    return resumes.filter((resume) =>
      resume.filename
        .toLowerCase()
        .includes(normalizedSearchTerm)
    );
  }, [resumes, searchTerm]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setSelectedFile(file);
  }

  async function handleUpload() {
    if (!selectedFile) {
      return;
    }

    try {
      await uploadMutation.mutateAsync(selectedFile);

      toast.success("Resume uploaded successfully.");

      setSelectedFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch {
      toast.error("Resume upload failed.");
    }
  }

  async function handleDelete(resumeId: number) {
    try {
      await deleteMutation.mutateAsync(resumeId);
      toast.success("Resume deleted successfully.");
    } catch {
      toast.error("Failed to delete resume.");
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Resumes"
        description="Upload and manage the resumes used for AI job analysis."
      />

      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="mb-6 flex items-start gap-4">
          <div className="rounded-xl bg-blue-600/15 p-3">
            <Upload className="h-5 w-5 text-blue-400" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Upload a resume
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Choose a PDF file to extract and store its content for AI
              analysis.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-5">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="block w-full text-sm text-slate-400 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-800 file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-white hover:file:bg-slate-700"
          />

          {selectedFile && (
            <div className="mt-4 flex items-center gap-3 rounded-lg bg-slate-900 p-3">
              <FileCheck2 className="h-5 w-5 text-emerald-400" />

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">
                  {selectedFile.name}
                </p>

                <p className="text-xs text-slate-500">
                  Ready to upload
                </p>
              </div>
            </div>
          )}

          <Button
            onClick={handleUpload}
            className="mt-4 bg-blue-600 text-white hover:bg-blue-700"
            disabled={!selectedFile || uploadMutation.isPending}
          >
            <Upload className="mr-2 h-4 w-4" />

            {uploadMutation.isPending
              ? "Uploading..."
              : "Upload PDF"}
          </Button>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Your resumes
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Files available for AI comparison and ATS analysis.
            </p>
          </div>

          {resumes.length > 0 && (
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

              <Input
                type="search"
                placeholder="Search resumes by filename..."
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
                className="h-24 animate-pulse rounded-2xl bg-slate-900"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="rounded-xl border border-red-900/50 bg-red-950/30 p-6">
            <p className="font-medium text-red-300">
              Failed to load resumes.
            </p>

            <p className="mt-1 text-sm text-red-400">
              Check that the backend server is running and refresh the page.
            </p>
          </div>
        )}

        {!isLoading && !isError && resumes.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800">
              <FileText className="h-7 w-7 text-slate-400" />
            </div>

            <p className="text-lg font-semibold text-white">
              No resumes uploaded
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Upload your first PDF resume to start generating AI insights.
            </p>
          </div>
        )}

        {!isLoading &&
          !isError &&
          resumes.length > 0 &&
          filteredResumes.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800">
                <Search className="h-7 w-7 text-slate-400" />
              </div>

              <p className="text-lg font-semibold text-white">
                No matching resumes found
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Try searching with a different filename.
              </p>
            </div>
          )}

        <div className="space-y-4">
          {filteredResumes.map((resume) => (
            <article
              key={resume.id}
              className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-slate-700 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="rounded-xl bg-blue-600/15 p-3">
                  <FileText className="h-6 w-6 text-blue-400" />
                </div>

                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">
                    {resume.filename}
                  </p>

                  <div className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                    <span>Resume #{resume.id}</span>

                    <span className="h-1 w-1 rounded-full bg-slate-600" />

                    <span className="text-emerald-400">
                      Ready for analysis
                    </span>
                  </div>
                </div>
              </div>

              <DeleteConfirmationDialog
                title="Delete resume?"
                description={`This will permanently delete "${resume.filename}". This action cannot be undone.`}
                onConfirm={() => handleDelete(resume.id)}
                trigger={
                  <Button
                    type="button"
                    size="icon"
                    className="bg-red-600 text-white hover:bg-red-700"
                    disabled={deleteMutation.isPending}
                    aria-label={`Delete ${resume.filename}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                }
              />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ResumesPage;