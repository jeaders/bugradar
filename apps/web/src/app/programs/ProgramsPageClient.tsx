"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ProgramCard } from "@/components/ProgramCard";
import { FilterBar } from "@/components/FilterBar";
import { Skeleton } from "@/components/Skeleton";
import type { Program, Platform, ApiResponse, Filters } from "@/types";

interface ProgramsPageClientProps {
  initialPlatforms?: Platform[];
}

function ProgramsPageContent({ initialPlatforms = [] }: ProgramsPageClientProps) {
  const searchParams = useSearchParams();
  const [programs, setPrograms] = useState<Program[]>([]);
  const [platforms] = useState<Platform[]>(initialPlatforms);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState({ total: 0, page: 1, perPage: 20, totalPages: 0 });

  const buildFilters = useCallback((): Filters => {
    return {
      q: searchParams.get("q") || undefined,
      platform: searchParams.get("platform") || undefined,
      kind: searchParams.get("kind") || undefined,
      visibility: searchParams.get("visibility") || undefined,
      lifecycle: searchParams.get("lifecycle") || undefined,
      sort: searchParams.get("sort") || "freshness",
      page: Number(searchParams.get("page")) || 1,
      perPage: Number(searchParams.get("per_page")) || 20,
    };
  }, [searchParams]);

  const fetchPrograms = useCallback(async () => {
    setLoading(true);
    try {
      const filters = buildFilters();
      const params = new URLSearchParams();
      
      if (filters.platform) params.set("platform", filters.platform);
      if (filters.kind) params.set("kind", filters.kind);
      if (filters.visibility) params.set("visibility", filters.visibility);
      if (filters.lifecycle) params.set("lifecycle", filters.lifecycle);
      if (filters.q) params.set("q", filters.q);
      if (filters.sort) params.set("sort", filters.sort);
      if (filters.page) params.set("page", String(filters.page));
      if (filters.perPage) params.set("per_page", String(filters.perPage));

      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const res = await fetch(`${baseUrl}/api/v1/programs?${params.toString()}`);
      
      if (!res.ok) throw new Error("Failed to fetch programs");
      
      const response: ApiResponse<Program> = await res.json();
      setPrograms(response.data);
      setMeta(response.meta);
    } catch (error) {
      console.error("Error fetching programs:", error);
      setPrograms([]);
    } finally {
      setLoading(false);
    }
  }, [buildFilters]);

  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  const handleFilterChange = (filters: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, "", newUrl);
    fetchPrograms();
  };

  const platformCodes = platforms.map((p) => p.code);

  return (
    <div className="space-y-6">
      <FilterBar
        filters={{
          q: searchParams.get("q") || undefined,
          platform: searchParams.get("platform") || undefined,
          kind: searchParams.get("kind") || undefined,
          visibility: searchParams.get("visibility") || undefined,
          lifecycle: searchParams.get("lifecycle") || undefined,
          sort: searchParams.get("sort") || undefined,
        }}
        onFilterChange={handleFilterChange}
        platforms={platformCodes}
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      ) : programs.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-400 text-lg">No programs found matching your criteria.</p>
          <p className="text-slate-500 text-sm mt-2">
            Try adjusting your filters or check back later.
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-sm text-slate-400">
            <span>
              Showing {programs.length} of {meta.total.toLocaleString()} programs
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>

          {meta.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-8">
              <button
                disabled={meta.page <= 1}
                className="btn btn-secondary disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-sm text-slate-400">
                Page {meta.page} of {meta.totalPages}
              </span>
              <button
                disabled={meta.page >= meta.totalPages}
                className="btn btn-secondary disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function ProgramsPageClient({ initialPlatforms }: ProgramsPageClientProps) {
  return (
    <Suspense fallback={<div className="text-slate-400">Loading programs...</div>}>
      <ProgramsPageContent initialPlatforms={initialPlatforms} />
    </Suspense>
  );
}
