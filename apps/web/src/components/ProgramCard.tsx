import Link from "next/link";
import { ExternalLink, DollarSign, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Program } from "@/types";

interface ProgramCardProps {
  program: Program;
}

const platformColors: Record<string, string> = {
  h1: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  bc: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  it: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  ywh: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  immunefi: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
};

const lifecycleBadgeClass: Record<string, string> = {
  new: "badge-new",
  upcoming: "badge-reactivated",
  active: "badge-active",
  older: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  suspended: "badge-suspended",
  reactivated: "badge-reactivated",
  closed: "bg-slate-600/10 text-slate-500 border-slate-600/20",
};

export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <Link href={`/program/${program.platform}/${program.handle}`}>
      <div className="card group cursor-pointer h-full flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-slate-100 group-hover:text-primary transition-colors truncate">
              {program.title}
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              @{program.platform}/{program.handle}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={cn("badge border", platformColors[program.platform] || "bg-slate-500/10 text-slate-400")}>
              {program.platform}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className={cn("badge border", lifecycleBadgeClass[program.lifecycle] || "badge-active")}>
            {program.lifecycle}
          </span>
          <span className="badge bg-slate-800/50 text-slate-400 border border-slate-700">
            {program.kind}
          </span>
          {program.visibility && (
            <span className="badge bg-slate-800/50 text-slate-400 border border-slate-700">
              {program.visibility}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-800">
          <div className="flex items-center gap-4 text-sm text-slate-500">
            {program.rewardMin && (
              <span className="flex items-center gap-1">
                <DollarSign className="h-3.5 w-3.5" />
                {program.rewardMin === program.rewardMax
                  ? program.rewardMax?.toLocaleString()
                  : `${program.rewardMin?.toLocaleString()} - ${program.rewardMax?.toLocaleString()}`}
                {program.currency && <span className="text-xs">{program.currency}</span>}
              </span>
            )}
            {program.targetCount !== undefined && (
              <span className="flex items-center gap-1">
                <Target className="h-3.5 w-3.5" />
                {program.targetCount} targets
              </span>
            )}
          </div>

          {program.canonicalUrl && (
            <ExternalLink className="h-4 w-4 text-slate-600 group-hover:text-primary transition-colors" />
          )}
        </div>
      </div>
    </Link>
  );
}
