"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ProgramCard } from "@/components/ProgramCard";
import { Skeleton } from "@/components/Skeleton";
import { Newspaper } from "lucide-react";
import type { Program, Update, ApiResponse } from "@/types";

function LatestPageContent() {
  const searchParams = useSearchParams();
  const [updates, setUpdates] = useState<Update[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUpdates() {
      setLoading(true);
      try {
        const type = searchParams.get("type") || "all";
        const since = searchParams.get("since");
        
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
        const params = new URLSearchParams({ type });
        if (since) params.set("since", since);

        const res = await fetch(`${baseUrl}/api/v1/updates?${params.toString()}`);
        
        if (!res.ok) throw new Error("Failed to fetch updates");
        
        const response: ApiResponse<Update> = await res.json();
        setUpdates(response.data);
      } catch (error) {
        console.error("Error fetching updates:", error);
        setUpdates([]);
      } finally {
        setLoading(false);
      }
    }

    fetchUpdates();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    );
  }

  if (updates.length === 0) {
    return (
      <div className="text-center py-16">
        <Newspaper className="h-12 w-12 text-slate-600 mx-auto mb-4" />
        <p className="text-slate-400 text-lg">No updates found.</p>
        <p className="text-slate-500 text-sm mt-2">
          Check back later for the latest program changes.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {updates.map((update) => (
        <div
          key={update.id}
          className="card flex items-center justify-between hover:border-primary/30 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 border border-slate-700">
                <Newspaper className="h-5 w-5 text-slate-400" />
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">
                {update.type === "program" ? (
                  <span className="text-primary">
                    {update.eventType.replace(/_/g, " ")}
                  </span>
                ) : (
                  <span className="text-blue-400">
                    Target {update.eventType}
                  </span>
                )}
                {update.programTitle && (
                  <span className="text-slate-400 ml-2">
                    - {update.programTitle}
                  </span>
                )}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {update.programPlatform && update.programHandle && (
                  <span>@{update.programPlatform}/{update.programHandle}</span>
                )}
                {update.targetIdentity && (
                  <span className="ml-2">{update.targetIdentity}</span>
                )}
              </p>
            </div>
          </div>
          <time className="text-xs text-slate-500 flex-shrink-0">
            {new Date(update.createdAt).toLocaleString()}
          </time>
        </div>
      ))}
    </div>
  );
}

export function LatestPageClient() {
  return (
    <Suspense fallback={<div className="text-slate-400">Loading latest updates...</div>}>
      <LatestPageContent />
    </Suspense>
  );
}
