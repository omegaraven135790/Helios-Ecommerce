"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import Navbar from "@/components/ui/navbar";
import "@/components/ui/css/auth.css";

// Only allow paths inside this site, so a crafted ?redirect= can't send users elsewhere
function safePath(path?: string) {
  return path && path.startsWith("/") && !path.startsWith("//") && !path.startsWith("/\\") ? path : "/";
}

function SignInForm({ redirectTo }: { redirectTo?: string }) {
  const router = useRouter();
  const destination = safePath(redirectTo);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const rememberMe = form.get("rememberMe") === "on";

    // No length check on sign-in: the server decides whether the password is right
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setPending(true);
    // The client returns { data, error } instead of throwing
    const { error: signInError } = await authClient.signIn.email({
      email,
      password,
      rememberMe,
      callbackURL: destination,
    });

    if (signInError) {
      setError(signInError.message ?? "Sign-in failed. Please try again.");
      setPending(false);
      return;
    }

    // Go back to where they came from and refresh server components so they see the session
    router.push(destination);
    router.refresh();
  }

  return (
    <div className="auth-page min-h-screen">
      <Navbar />
      <div className="flex justify-center px-6 pb-16 pt-32">
        <form onSubmit={handleSubmit} className="auth-card w-full max-w-md space-y-5 p-8">
          <div>
            <h1 className="font-header text-3xl">Welcome back</h1>
            <p className="mt-2 text-sm text-text-color/75">Sign in to track orders and check out faster.</p>
          </div>

          <div>
            <label htmlFor="signin-email" className="auth-label">Email</label>
            <input id="signin-email" className="auth-input" type="email" name="email" autoComplete="email" required />
          </div>

          <div>
            <label htmlFor="signin-password" className="auth-label">Password</label>
            <input
              id="signin-password"
              className="auth-input"
              type="password"
              name="password"
              autoComplete="current-password"
              required
            />
          </div>

          <label className="flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" name="rememberMe" defaultChecked className="size-4 accent-text-color" />
            Keep me signed in
          </label>

          {error && (
            <p role="alert" className="auth-error">
              {error}
            </p>
          )}

          <button type="submit" disabled={pending} className="btn-primary w-full disabled:cursor-wait disabled:opacity-70">
            {pending && <span aria-hidden className="auth-spinner" />}
            {pending ? "Signing in…" : "Sign in"}
          </button>

          <p className="text-center text-sm">
            New here?{" "}
            <Link
              href={destination === "/" ? "/signup" : `/signup?redirect=${encodeURIComponent(destination)}`}
              className="font-bold underline underline-offset-4 hover:text-accent-color"
            >
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignInForm;