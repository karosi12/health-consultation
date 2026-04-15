"use client";

import Link from "next/link";
import {
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/clerk-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="absolute right-4 top-4 flex items-center gap-4">
        <SignedIn>
          <Link
            href="/product"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            App
          </Link>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <SignInButton mode="modal">
            <button
              type="button"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Sign in
            </button>
          </SignInButton>
        </SignedOut>
      </div>

      <div className="container mx-auto flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-100 md:text-5xl">
          Healthcare Consultation Assistant
        </h1>
        <p className="mb-8 max-w-xl text-lg text-gray-600 dark:text-gray-400">
          AI-powered medical consultation summaries
        </p>
        <SignedIn>
          <Link
            href="/product"
            className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Open consultation app
          </Link>
        </SignedIn>
        <SignedOut>
          <SignInButton mode="modal">
            <button
              type="button"
              className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Get started
            </button>
          </SignInButton>
        </SignedOut>
      </div>
    </main>
  );
}
