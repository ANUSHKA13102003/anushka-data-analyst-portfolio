"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ivory/60 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-display text-lg font-semibold text-ink"
          >
            <span className="gradient-button flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold text-white">
              AS
            </span>
            Anushka
          </Link>
          <p className="mt-2 text-xs text-ink-soft">
            © {new Date().getFullYear()} Anushka · Data Analyst (Fresher) · Greater Noida, India
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Anushka"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
          >
            <Code2 className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
