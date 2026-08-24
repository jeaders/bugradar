import { Suspense } from "react";
import { ProgramsPageClient } from "./ProgramsPageClient";
import { StatsCardsSkeleton } from "@/components/StatsCardsSkeleton";

export const metadata = {
  title: "Programs",
  description: "Browse all bug bounty programs tracked by BugRadar.",
};

export default function ProgramsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-2">Programs</h1>
        <p className="text-slate-400">
          Browse and discover bug bounty programs across all supported platforms.
        </p>
      </div>

      <Suspense fallback={<StatsCardsSkeleton />}>
        <StatsCardsWrapper />
      </Suspense>

      <Suspense fallback={<div className="text-slate-400">Loading programs...</div>}>
        <ProgramsPageClient />
      </Suspense>
    </div>
  );
}

async function getStats() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
  try {
    const res = await fetch(`${baseUrl}/api/v1/stats`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error("Failed to fetch stats");
    return res.json();
  } catch {
    return {
      totalPrograms: 0,
      totalPlatforms: 0,
      newToday: 0,
      updatedToday: 0,
    };
  }
}

async function getPlatforms() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
  try {
    const res = await fetch(`${baseUrl}/api/v1/platforms`, { next: { revalidate: 300 } });
    if (!res.ok) throw new Error("Failed to fetch platforms");
    return res.json();
  } catch {
    return [];
  }
}

async function StatsCardsWrapper() {
  const stats = await getStats();
  const platforms = await getPlatforms();

  return (
    <>
      <StatsCards stats={stats} />
      <ProgramsPageClient initialPlatforms={platforms} />
    </>
  );
}

import { StatsCards } from "@/components/StatsCards";
