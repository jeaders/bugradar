import { Suspense } from "react";
import { PlatformsPageClient } from "./PlatformsPageClient";

export const metadata = {
  title: "Platforms",
  description: "Platform intelligence and statistics for bug bounty platforms.",
};

export default function PlatformsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-2">Platforms</h1>
        <p className="text-slate-400">
          Overview of supported bug bounty platforms and their program statistics.
        </p>
      </div>

      <Suspense fallback={<div className="text-slate-400">Loading platforms...</div>}>
        <PlatformsPageClient />
      </Suspense>
    </div>
  );
}
