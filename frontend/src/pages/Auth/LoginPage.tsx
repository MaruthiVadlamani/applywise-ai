import { FormEvent, useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  FileSearch,
  Sparkles,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("testuser@example.com");
  const [password, setPassword] = useState("Password123");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      await login({
        email: email.trim(),
        password,
      });

      toast.success("Welcome back to ApplyWise AI.");
      navigate("/");
    } catch {
      setError("Invalid email or password.");
      toast.error("Login failed. Please check your credentials.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="hidden border-r border-slate-800 bg-slate-950 p-12 lg:flex lg:flex-col lg:justify-between">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-950/40">
                <Sparkles className="h-6 w-6 text-white" />
              </div>

              <div>
                <p className="text-xl font-bold text-white">
                  ApplyWise AI
                </p>

                <p className="text-sm text-slate-400">
                  Resume intelligence platform
                </p>
              </div>
            </Link>
          </div>

          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-900/50 bg-blue-950/30 px-4 py-2 text-sm text-blue-300">
              <BrainCircuit className="h-4 w-4" />
              AI-powered application preparation
            </div>

            <h1 className="text-5xl font-bold leading-tight text-white">
              Build stronger job applications with better insights.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-400">
              Compare resumes with job descriptions, identify missing skills,
              improve ATS performance, and prepare for interviews from one
              workspace.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-emerald-500/15 p-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                </div>

                <div>
                  <p className="font-medium text-white">
                    Personalized match and ATS scores
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Understand how well your resume fits each opportunity.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-blue-500/15 p-2.5">
                  <FileSearch className="h-5 w-5 text-blue-400" />
                </div>

                <div>
                  <p className="font-medium text-white">
                    Actionable AI recommendations
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Discover missing skills, strengths, weaknesses, and next
                    steps.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-600">
            Built for students and early-career job seekers.
          </p>
        </section>

        <section className="flex items-center justify-center px-5 py-12 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>

                <div>
                  <p className="text-lg font-bold text-white">
                    ApplyWise AI
                  </p>

                  <p className="text-xs text-slate-400">
                    Resume intelligence platform
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7 shadow-2xl shadow-black/20 sm:p-9">
              <div className="mb-8">
                <p className="text-sm font-medium text-blue-400">
                  Welcome back
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                  Sign in to your account
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Continue managing your resumes, job descriptions, and AI
                  analyses.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">
                    Email address
                  </Label>

                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    placeholder="you@example.com"
                    className="h-11 border-slate-700 bg-slate-950 text-white placeholder:text-slate-600 focus-visible:ring-blue-500"
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-slate-300">
                    Password
                  </Label>

                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    placeholder="Enter your password"
                    className="h-11 border-slate-700 bg-slate-950 text-white placeholder:text-slate-600 focus-visible:ring-blue-500"
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </div>

                {error && (
                  <div className="rounded-lg border border-red-900/50 bg-red-950/30 px-4 py-3">
                    <p className="text-sm text-red-300">
                      {error}
                    </p>
                  </div>
                )}

                <Button
                  type="submit"
                  className="h-11 w-full bg-blue-600 text-white hover:bg-blue-700"
                  disabled={
                    !email.trim() ||
                    !password ||
                    isSubmitting
                  }
                >
                  {isSubmitting ? (
                    "Signing in..."
                  ) : (
                    <>
                      Sign in
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              <p className="mt-7 text-center text-sm text-slate-400">
                Don&apos;t have an account?{" "}
                <Link
                  to="/register"
                  className="font-medium text-blue-400 hover:text-blue-300"
                >
                  Create an account
                </Link>
              </p>
            </div>

            <p className="mt-6 text-center text-xs text-slate-600">
              Your resumes and application data are protected by secure
              authentication.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default LoginPage;