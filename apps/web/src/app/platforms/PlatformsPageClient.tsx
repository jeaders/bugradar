"use client";

import { useState, useEffect, Suspense } from "react";
import { GitCompare, TrendingUp, Award, Activity } from "lucide-react";
import type { Platform } from "@/types";

function PlatformsPageContent() {
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPlatforms() {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
        const res = await fetch(`${baseUrl}/api/v1/platforms`);
        
        if (!res.ok) throw new Error("Failed to fetch platforms");
        
        const data: Platform[] = await res.json();
        setPlatforms(data);
      } catch (error) {
        console.error("Error fetching platforms:", error);
        setPlatforms([]);
      } finally {
        setLoading(false);
      }
    }

    fetchPlatforms();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-40 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (platforms.length === 0) {
    return (
      <div className="text-center py-16">
        <GitCompare className="h-12 w-12 text-slate-600 mx-auto mb-4" />
        <p className="text-slate-400 text-lg">No platforms available yet.</p>
        <p className="text-slate-500 text-sm mt-2">
          Platforms will appear here once data is synced.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {platforms.map((platform) => (
        <a
          key={platform.code}
          href={`/programs?platform=${platform.code}`}
          className="card group cursor-pointer hover:border-primary/30 transition-all duration-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-100 group-hover:text-primary transition-colors">
                {platform.name}
              </h3>
              <p className="text-sm text-slate-500 font-mono mt-1">
                {platform.code}
              </p>
            </div>
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
              <GitCompare className="h-5 w-5 text-primary" />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-4 border-t border-slate-800">
            <Award className="h-4 w-4 text-slate-500" />
            <span className="text-sm text-slate-400">
              {platform.programCount.toLocaleString()} programs
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}

export function PlatformsPageClient() {
  return (
    <Suspense fallback={<div className="text-slate-400">Loading platforms...</div>}>
      <PlatformsPageContent />
    </Suspense>
  );
}
