import {
  ChangeEvent,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CheckCircle2,
  FileCheck2,
  FileText,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  X,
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

const MAX_FILE_SIZE = 10 * 1024 * 1024;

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

  function clearSelectedFile() {
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;

    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (file.type !== "application/pdf") {
      toast.error("Please select a PDF file.");
      clearSelectedFile();
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.error("The selected PDF must be smaller than 10 MB.");
      clearSelectedFile();
      return;
    }

    setSelectedFile(file);
  }

  async function handleUpload() {
    if (!selectedFile) {
      return;
    }

    try {
      await uploadMutation.mutateAsync(selectedFile);

      toast.success("Resume uploaded successfully.");
      clearSelectedFile();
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
    <div className="space-y-10">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <PageHeader
          title="Resumes"
          description="Upload and manage the resume files used for AI matching and ATS analysis."
        />

        {!isLoading && !isError && resumes.length > 0 && (
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-900/50 bg-emerald-950/30 px-4 py-2 text-sm font-medium text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            {resumes.length}{" "}
            {resumes.length === 1 ? "resume" : "resumes"} ready
          </div>
        )}
      </div>

      <section className="overflow-hidden rounded-2xl border border-blue-900/40 bg-gradient-to-br from-blue-950/30 via-slate-900/70 to-slate-950">
        <div className="border-b border-slate-800 p-6 sm:p-7">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-blue-600/15 p-3">
              <Upload className="h-5 w-5 text-blue-400" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                Upload a resume
              </h2>

              <p className="mt-1 text-sm leading-6 text-slate-400">
                Select a PDF resume. ApplyWise will extract its content and
                prepare it for AI analysis.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/50 p-6 transition hover:border-blue-800/70">
            <input
              ref={fileInputRef}
              id="resume-file"
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              className="sr-only"
            />

            {!selectedFile ? (
              <label
                htmlFor="resume-file"
                className="flex cursor-pointer flex-col items-center justify-center py-8 text-center"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/15">
                  <Upload className="h-7 w-7 text-blue-400" />
                </div>

                <p className="font-semibold text-white">
                  Choose a PDF resume
                </p>

                <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
                  Click to browse your files. PDF files up to 10 MB are
                  supported.
                </p>

                <span className="mt-5 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700">
                  Browse files
                </span>
              </label>
            ) : (
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="rounded-xl bg-emerald-500/15 p-3">
                    <FileCheck2 className="h-6 w-6 text-emerald-400" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">
                      {selectedFile.name}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                      <span>{formatFileSize(selectedFile.size)}</span>

                      <span className="h-1 w-1 rounded-full bg-slate-600" />

                      <span className="text-emerald-400">
                        Ready to upload
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    size="icon"
                    className="border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white"
                    onClick={clearSelectedFile}
                    disabled={uploadMutation.isPending}
                    aria-label="Remove selected file"
                  >
                    <X className="h-4 w-4" />
                  </Button>

                  <Button
                    type="button"
                    onClick={handleUpload}
                    className="bg-blue-600 text-white hover:bg-blue-700"
                    disabled={uploadMutation.isPending}
                  >
                    <Upload className="mr-2 h-4 w-4" />

                    {uploadMutation.isPending
                      ? "Uploading..."
                      : "Upload PDF"}
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            Resume text is extracted securely for your account.
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Your resumes
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Files available for resume matching and ATS analysis.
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
                className="h-11 border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
              />
            </div>
          )}
        </div>

        {isLoading && (
          <div className="space-y-4">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="h-28 animate-pulse rounded-2xl bg-slate-900"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="rounded-2xl border border-red-900/50 bg-red-950/30 p-7">
            <p className="font-semibold text-red-300">
              Failed to load resumes.
            </p>

            <p className="mt-2 text-sm leading-6 text-red-400">
              Refresh the page. The backend may be waking up after a period of
              inactivity.
            </p>
          </div>
        )}

        {!isLoading && !isError && resumes.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800">
              <FileText className="h-8 w-8 text-slate-400" />
            </div>

            <p className="text-lg font-semibold text-white">
              No resumes uploaded
            </p>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              Upload your first PDF resume above to begin generating AI
              insights and job-match scores.
            </p>
          </div>
        )}

        {!isLoading &&
          !isError &&
          resumes.length > 0 &&
          filteredResumes.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800">
                <Search className="h-8 w-8 text-slate-400" />
              </div>

              <p className="text-lg font-semibold text-white">
                No matching resumes
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Try searching with a different filename.
              </p>
            </div>
          )}

        <div className="grid gap-4">
          {filteredResumes.map((resume) => (
            <article
              key={resume.id}
              className="group flex flex-col gap-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-slate-700 hover:bg-slate-900 hover:shadow-xl hover:shadow-slate-950/30 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="rounded-xl bg-blue-600/15 p-3 transition group-hover:bg-blue-600/20">
                  <FileText className="h-6 w-6 text-blue-400" />
                </div>

                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">
                    {resume.filename}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                    <span>Resume #{resume.id}</span>

                    <span className="h-1 w-1 rounded-full bg-slate-600" />

                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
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
                    className="bg-red-600/90 text-white hover:bg-red-600"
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

function formatFileSize(bytes: number) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default ResumesPage;