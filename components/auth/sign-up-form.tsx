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

function SignupForm({ redirectTo }: { redirectTo?: string }) {
  const router = useRouter();
  const destination = safePath(redirectTo);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const image = String(form.get("image") ?? "").trim();

    if (!name || !email || !password) {
      setError("Name, email and password are required.");
      return;
    }
    if (password.length < 8 || password.length > 128) {
      setError("Password must be between 8 and 128 characters.");
      return;
    }

    setPending(true);
    // The client returns { data, error } instead of throwing
    const { error: signUpError } = await authClient.signUp.email({
      name,
      email,
      password,
      image: image || undefined,
      callbackURL: destination,
    });

    if (signUpError) {
      setError(signUpError.message ?? "Something went wrong. Please try again.");
      setPending(false);
      return;
    }

    // Signed in automatically: go back to where they came from and refresh server components
    router.push(destination);
    router.refresh();
  }

  return (
    <div className="auth-page min-h-screen">
      <Navbar />
      <div className="flex justify-center px-6 pb-16 pt-32">
        <form onSubmit={handleSubmit} className="auth-card w-full max-w-md space-y-5 p-8" noValidate={false}>
          <div>
            <h1 className="font-header text-3xl">Create your account</h1>
            <p className="mt-2 text-sm text-text-color/75">Track your orders and check out faster next time.</p>
          </div>

          <div>
            <label htmlFor="signup-name" className="auth-label">Name</label>
            <input id="signup-name" className="auth-input" type="text" name="name" autoComplete="name" required />
          </div>

          <div>
            <label htmlFor="signup-email" className="auth-label">Email</label>
            <input id="signup-email" className="auth-input" type="email" name="email" autoComplete="email" required />
          </div>

          <div>
            <label htmlFor="signup-password" className="auth-label">Password</label>
            <input
              id="signup-password"
              className="auth-input"
              type="password"
              name="password"
              autoComplete="new-password"
              minLength={8}
              maxLength={128}
              required
              aria-describedby="signup-password-hint"
            />
            <p id="signup-password-hint" className="mt-1.5 text-xs text-text-color/60">At least 8 characters.</p>
          </div>

          <div>
            <label htmlFor="signup-image" className="auth-label">
              Profile image URL <span className="font-normal text-text-color/60">(optional)</span>
            </label>
            <input id="signup-image" className="auth-input" type="url" name="image" placeholder="https://" />
          </div>

          {error && (
            <p role="alert" className="auth-error">
              {error}
            </p>
          )}

          <button type="submit" disabled={pending} className="btn-primary w-full disabled:cursor-wait disabled:opacity-70">
            {pending && <span aria-hidden className="auth-spinner" />}
            {pending ? "Creating account…" : "Sign up"}
          </button>

          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link
              href={destination === "/" ? "/sign-in" : `/sign-in?redirect=${encodeURIComponent(destination)}`}
              className="font-bold underline underline-offset-4 hover:text-accent-color"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignupForm;