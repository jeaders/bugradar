"use client";

import { useState } from "react";
import { Search, Filter, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  filters: {
    q?: string;
    platform?: string;
    kind?: string;
    visibility?: string;
    lifecycle?: string;
    sort?: string;
  };
  onFilterChange: (filters: Record<string, string>) => void;
  platforms: string[];
}

export function FilterBar({ filters, onFilterChange, platforms }: FilterBarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (key: string, value: string) => {
    onFilterChange({ [key]: value });
  };

  const clearFilters = () => {
    onFilterChange({
      q: "",
      platform: "",
      kind: "",
      visibility: "",
      lifecycle: "",
      sort: "freshness",
    });
  };

  const hasActiveFilters = Object.values(filters).some((v) => v && v !== "freshness");

  return (
    <div className="mb-6 space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search programs..."
            value={filters.q || ""}
            onChange={(e) => handleChange("q", e.target.value)}
            className="input pl-9"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "btn",
              isOpen || hasActiveFilters
                ? "btn-primary"
                : "btn-secondary"
            )}
          >
            <Filter className="h-4 w-4" />
            Filters
            {hasActiveFilters && (
              <span className="ml-1 h-2 w-2 rounded-full bg-white" />
            )}
          </button>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="btn btn-secondary"
            >
              <X className="h-4 w-4" />
              Clear
            </button>
          )}
        </div>
      </div>

      {isOpen && (
        <div className="card animate-slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1.5">
                Platform
              </label>
              <select
                value={filters.platform || ""}
                onChange={(e) => handleChange("platform", e.target.value)}
                className="input"
              >
                <option value="">All platforms</option>
                {platforms.map((p) => (
                  <option key={p} value={p}>
                    {p.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1.5">
                Type
              </label>
              <select
                value={filters.kind || ""}
                onChange={(e) => handleChange("kind", e.target.value)}
                className="input"
              >
                <option value="">All types</option>
                <option value="bbp">BBP</option>
                <option value="vdp">VDP</option>
                <option value="audit">Audit</option>
                <option value="contest">Contest</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1.5">
                Visibility
              </label>
              <select
                value={filters.visibility || ""}
                onChange={(e) => handleChange("visibility", e.target.value)}
                className="input"
              >
                <option value="">All</option>
                <option value="public">Public</option>
                <option value="application">Application</option>
                <option value="registered">Registered</option>
                <option value="private-accessible">Private</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1.5">
                Lifecycle
              </label>
              <select
                value={filters.lifecycle || ""}
                onChange={(e) => handleChange("lifecycle", e.target.value)}
                className="input"
              >
                <option value="">All</option>
                <option value="new">New</option>
                <option value="upcoming">Upcoming</option>
                <option value="active">Active</option>
                <option value="older">Older</option>
                <option value="suspended">Suspended</option>
                <option value="reactivated">Reactivated</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1.5">
                Sort by
              </label>
              <select
                value={filters.sort || "freshness"}
                onChange={(e) => handleChange("sort", e.target.value)}
                className="input"
              >
                <option value="freshness">Freshness</option>
                <option value="name">Name</option>
                <option value="reward">Reward</option>
                <option value="updated">Last Updated</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
