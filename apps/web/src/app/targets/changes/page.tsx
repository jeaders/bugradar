import { Suspense } from "react";
import { TargetsChangesClient } from "./TargetsChangesClient";

export const metadata = {
  title: "Target Changes",
  description: "Track target additions, removals, and updates across bug bounty programs.",
};

export default function TargetsChangesPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-2">Target Changes</h1>
        <p className="text-slate-400">
          Monitor target additions, removals, and updates in real-time.
        </p>
      </div>

      <Suspense fallback={<div className="text-slate-400">Loading target changes...</div>}>
        <TargetsChangesClient />
      </Suspense>
    </div>
  );
}
