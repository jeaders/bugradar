"use client";

import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <Header />
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl font-bold text-red-400 mb-4">500</div>
          <h1 className="text-2xl font-bold text-slate-100 mb-2">Something went wrong</h1>
          <p className="text-slate-400 mb-8">
            We encountered an unexpected error. Please try again later.
          </p>
          <button
            onClick={reset}
            className="btn btn-primary"
          >
            Try again
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}
