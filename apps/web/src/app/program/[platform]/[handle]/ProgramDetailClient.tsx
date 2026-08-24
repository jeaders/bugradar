"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  DollarSign,
  Target,
  Shield,
  Calendar,
  Globe,
  Activity,
  Clock,
  Link as LinkIcon,
} from "lucide-react";
import type { Program } from "@/types";

interface ProgramDetailClientProps {
  program: Program;
}

export function ProgramDetailClient({ program }: ProgramDetailClientProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "targets" | "history">("overview");

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span className="badge bg-primary/10 text-primary border border-primary/20">
                {program.platform}
              </span>
              <span className="badge bg-slate-800/50 text-slate-400 border border-slate-700">
                {program.kind}
              </span>
              <span className="badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {program.lifecycle}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-slate-100 mb-2">{program.title}</h1>
            <p className="text-slate-400 font-mono text-sm">
              @{program.platform}/{program.handle}
            </p>
          </div>

          {program.canonicalUrl && (
            <a
              href={program.canonicalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary flex-shrink-0"
            >
              <ExternalLink className="h-4 w-4" />
              Open Bounty Page
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800">
          {program.rewardMin && (
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <DollarSign className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Reward</p>
                <p className="text-sm font-medium text-slate-200">
                  {program.rewardMin === program.rewardMax
                    ? program.rewardMax?.toLocaleString()
                    : `${program.rewardMin?.toLocaleString()} - ${program.rewardMax?.toLocaleString()}`}
                  {program.currency && <span className="text-slate-400 ml-1">{program.currency}</span>}
                </p>
              </div>
            </div>
          )}

          {program.targetCount !== undefined && (
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <Target className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Targets</p>
                <p className="text-sm font-medium text-slate-200">
                  {program.targetCount}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Visibility</p>
              <p className="text-sm font-medium text-slate-200 capitalize">
                {program.visibility.replace("-", " ")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20">
              <Clock className="h-5 w-5 text-orange-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Last Updated</p>
              <p className="text-sm font-medium text-slate-200">
                {program.lastChangedAt
                  ? new Date(program.lastChangedAt).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center gap-1 border-b border-slate-800 mb-6">
          {(["overview", "targets", "history"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                px-4 py-2 text-sm font-medium transition-all duration-200 relative
                ${activeTab === tab
                  ? "text-primary"
                  : "text-slate-400 hover:text-slate-200"
                }
              `}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-200">Program Overview</h3>
            <p className="text-slate-400">
              Detailed information about this bug bounty program. This section will contain
              the program scope, rules of engagement, and other relevant details.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                <Calendar className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-xs text-slate-400">First Seen</p>
                  <p className="text-sm font-medium text-slate-200">
                    {new Date(program.firstSeenAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                <Calendar className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-xs text-slate-400">Last Seen</p>
                  <p className="text-sm font-medium text-slate-200">
                    {new Date(program.lastSeenAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "targets" && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">Targets will be loaded here.</p>
            <p className="text-slate-500 text-sm mt-2">
              This section displays in-scope and out-of-scope targets for this program.
            </p>
          </div>
        )}

        {activeTab === "history" && (
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">Event history will be displayed here.</p>
            <p className="text-slate-500 text-sm mt-2">
              Track all changes to this program over time.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
