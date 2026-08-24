"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Target, Plus, Minus, Edit, RefreshCw } from "lucide-react";
import type { Update, ApiResponse } from "@/types";

function TargetsChangesContent() {
  const searchParams = useSearchParams();
  const [updates, setUpdates] = useState<Update[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTargetChanges() {
      setLoading(true);
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
        const res = await fetch(`${baseUrl}/api/v1/updates?type=targets`);
        
        if (!res.ok) throw new Error("Failed to fetch target changes");
        
        const response: ApiResponse<Update> = await res.json();
        setUpdates(response.data);
      } catch (error) {
        console.error("Error fetching target changes:", error);
        setUpdates([]);
      } finally {
        setLoading(false);
      }
    }

    fetchTargetChanges();
  }, [searchParams]);

  const getEventIcon = (eventType: string) => {
    switch (eventType) {
      case "added":
        return <Plus className="h-4 w-4 text-emerald-400" />;
      case "removed":
        return <Minus className="h-4 w-4 text-red-400" />;
      case "updated":
        return <Edit className="h-4 w-4 text-blue-400" />;
      default:
        return <RefreshCw className="h-4 w-4 text-slate-400" />;
    }
  };

  const getEventColor = (eventType: string) => {
    switch (eventType) {
      case "added":
        return "text-emerald-400";
      case "removed":
        return "text-red-400";
      case "updated":
        return "text-blue-400";
      default:
        return "text-slate-400";
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton h-16 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (updates.length === 0) {
    return (
      <div className="text-center py-16">
        <Target className="h-12 w-12 text-slate-600 mx-auto mb-4" />
        <p className="text-slate-400 text-lg">No target changes found.</p>
        <p className="text-slate-500 text-sm mt-2">
          Target changes will appear here when programs are updated.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {updates.map((update) => (
        <div
          key={update.id}
          className="card flex items-center justify-between hover:border-primary/30 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              {getEventIcon(update.eventType)}
            </div>
            <div>
              <p className={`text-sm font-medium ${getEventColor(update.eventType)}`}>
                {update.eventType.replace(/_/g, " ").toUpperCase()}
              </p>
              <p className="text-sm text-slate-300 mt-0.5">
                {update.programTitle && (
                  <span>{update.programTitle}</span>
                )}
                {update.targetIdentity && (
                  <span className="font-mono text-xs ml-2 bg-slate-800 px-2 py-0.5 rounded">
                    {update.targetIdentity}
                  </span>
                )}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {update.programPlatform && update.programHandle && (
                  <span>@{update.programPlatform}/{update.programHandle}</span>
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

export function TargetsChangesClient() {
  return (
    <Suspense fallback={<div className="text-slate-400">Loading target changes...</div>}>
      <TargetsChangesContent />
    </Suspense>
  );
}
