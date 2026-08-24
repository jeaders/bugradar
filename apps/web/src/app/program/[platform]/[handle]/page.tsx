import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, DollarSign, Target, Shield, Calendar, Globe } from "lucide-react";
import { ProgramDetailClient } from "./ProgramDetailClient";

interface ProgramPageProps {
  params: Promise<{ platform: string; handle: string }>;
}

export async function generateMetadata({ params }: ProgramPageProps) {
  const { platform, handle } = await params;
  return {
    title: `${platform}/${handle} | BugRadar`,
    description: `Bug bounty program details for ${handle} on ${platform}.`,
  };
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { platform, handle } = await params;

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
  
  let program;
  try {
    const res = await fetch(`${baseUrl}/api/v1/programs/${platform}/${handle}`, {
      next: { revalidate: 60 },
    });
    
    if (!res.ok) {
      if (res.status === 404) return notFound();
      throw new Error("Failed to fetch program");
    }
    
    program = await res.json();
  } catch (error) {
    console.error("Error fetching program:", error);
    return notFound();
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link
          href="/programs"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to programs
        </Link>
      </div>

      <ProgramDetailClient program={program} />
    </div>
  );
}
