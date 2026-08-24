"use client";

import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-surface-dark mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-400">
              © {currentYear} BugRadar. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-500">
            <Link href="/programs" className="hover:text-slate-300 transition-colors">
              Programs
            </Link>
            <Link href="/latest" className="hover:text-slate-300 transition-colors">
              Latest
            </Link>
            <Link href="/platforms" className="hover:text-slate-300 transition-colors">
              Platforms
            </Link>
          </div>

          <div className="text-sm text-slate-500">
            Designed & Developed by{" "}
            <span className="text-primary font-medium">Alex Mirici</span>{" "}
            <span className="text-slate-600">|</span>{" "}
            <span className="text-slate-400">Web Developer</span>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-800/50 text-center">
          <p className="text-xs text-slate-600">
            BugRadar is not affiliated with any bug bounty platform. All program data is sourced from public information.
          </p>
        </div>
      </div>
    </footer>
  );
}
