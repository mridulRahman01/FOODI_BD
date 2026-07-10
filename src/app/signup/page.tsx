"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import Logo from "@/components/Logo";
import { useAuth } from "@/context/AuthContext";
import { ApiError, ApiUnavailableError } from "@/lib/api";

export default function SignupPage() {
  const router = useRouter();
  const { signup, apiAvailable } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await signup(name, email, password);
      if (result.needsConfirmation) {
        setNeedsConfirmation(true);
      } else {
        router.push("/");
      }
    } catch (err) {
      if (err instanceof ApiUnavailableError || err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (needsConfirmation) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-lg ring-1 ring-neutral-100">
          <CheckCircle2 size={48} className="mx-auto text-green-500" />
          <h1 className="mt-4 text-2xl font-extrabold text-neutral-900">
            Check your email
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            We sent a confirmation link to <strong>{email}</strong>. Confirm it,
            then log in.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block rounded-full bg-primary-600 px-8 py-3 text-sm font-bold text-white hover:bg-primary-700"
          >
            Go to Log in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg ring-1 ring-neutral-100">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <h1 className="text-center text-2xl font-extrabold text-neutral-900">
          Create your account
        </h1>
        <p className="mt-1 text-center text-sm text-neutral-500">
          Join Foodi and get your favourite food delivered
        </p>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-neutral-400">
          <ShieldCheck size={14} className="text-green-600" />
          Secured with httpOnly session cookies
        </p>

        {!apiAvailable && (
          <div className="mt-4 flex gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>
              The API server is not running. Start it with{" "}
              <code className="font-mono">npm run dev --prefix server</code>,
              then try again.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
              Full name
            </label>
            <input
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-primary-400"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-primary-400"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-primary-400"
            />
          </div>

          {error && (
            <p className="flex items-start gap-2 rounded-xl bg-primary-50 p-3 text-xs text-primary-700">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 py-3.5 text-sm font-bold text-white transition hover:bg-primary-700 disabled:opacity-60"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            Sign up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-primary-600 hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
