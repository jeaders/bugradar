import { Suspense } from "react";
import { LatestPageClient } from "./LatestPageClient";

export const metadata = {
  title: "Latest",
  description: "Latest bug bounty program updates and changes.",
};

export default function LatestPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-2">Latest Updates</h1>
        <p className="text-slate-400">
          Recent changes and new programs across all platforms.
        </p>
      </div>

      <Suspense fallback={<div className="text-slate-400">Loading latest updates...</div>}>
        <LatestPageClient />
      </Suspense>
    </div>
  );
}
