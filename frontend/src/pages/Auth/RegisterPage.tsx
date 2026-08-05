import { FormEvent, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/services/api";

function RegisterPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      await api.post("/auth/register", {
        full_name: fullName.trim(),
        email: email.trim(),
        password,
      });

      toast.success("Account created successfully. You can now sign in.");

      navigate("/login");
    } catch (requestError: any) {
      const message =
        requestError.response?.data?.detail ??
        "Unable to create your account. Please try again.";

      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-slate-950 text-white lg:grid-cols-2">
      <section className="hidden border-r border-slate-800 bg-slate-950 p-12 lg:flex lg:flex-col lg:justify-between">
        <div>
          <div className="mb-16 flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-3">
              <Sparkles className="h-6 w-6 text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold">ApplyWise AI</h1>
              <p className="text-sm text-slate-400">
                Resume intelligence platform
              </p>
            </div>
          </div>

          <div className="max-w-xl">
            <p className="mb-4 inline-flex rounded-full border border-blue-900/60 bg-blue-950/40 px-3 py-1 text-sm text-blue-300">
              AI-powered application preparation
            </p>

            <h2 className="text-5xl font-bold leading-tight">
              Build stronger job applications with better insights.
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-400">
              Compare resumes with job descriptions, identify missing skills,
              improve ATS performance, and prepare for interviews from one
              workspace.
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-500">
          Built for students and early-career job seekers.
        </p>
      </section>

      <main className="flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-7 shadow-2xl sm:p-9">
          <div className="mb-8">
            <p className="mb-2 font-medium text-blue-400">
              Get started
            </p>

            <h2 className="text-3xl font-bold">
              Create your account
            </h2>

            <p className="mt-3 text-slate-400">
              Start managing your resumes, job descriptions, and AI analyses.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="full-name">Full name</Label>

              <Input
                id="full-name"
                required
                autoComplete="name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Sai Vadlamani"
                className="h-12 border-slate-700 bg-slate-950"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>

              <Input
                id="email"
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="h-12 border-slate-700 bg-slate-950"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>

              <Input
                id="password"
                required
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                className="h-12 border-slate-700 bg-slate-950"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm-password">
                Confirm password
              </Label>

              <Input
                id="confirm-password"
                required
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                placeholder="Enter your password again"
                className="h-12 border-slate-700 bg-slate-950"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-900/60 bg-red-950/40 p-4 text-sm text-red-300">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="h-12 w-full bg-blue-600 text-white hover:bg-blue-700"
              disabled={
                !fullName.trim() ||
                !email.trim() ||
                !password ||
                !confirmPassword ||
                isSubmitting
              }
            >
              {isSubmitting ? "Creating account..." : "Create account"}

              {!isSubmitting && (
                <ArrowRight className="ml-2 h-4 w-4" />
              )}
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-blue-400 hover:text-blue-300"
            >
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default RegisterPage;