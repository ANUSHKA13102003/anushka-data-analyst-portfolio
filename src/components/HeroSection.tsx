"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

export function HeroSection() {
  const openAsk = () =>
    window.dispatchEvent(new CustomEvent("open-ask-anushka"));

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-20 lg:pt-14">
        {/* Left */}
        <div className="lg:col-span-7">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/35 bg-teal/[0.08] px-3.5 py-1.5 font-sans text-xs font-medium text-teal-deep">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              {PROFILE.availability}
            </span>
          </motion.div>

          <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft">
            {PROFILE.secondaryLabel}
          </p>

          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 font-display text-[2.45rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[4.15rem]"
          >
            I check the number before you{" "}
            <span className="text-gradient">trust it.</span>
          </motion.h1>

          <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink-muted sm:text-lg">
            {PROFILE.hero.supportingHeadline}
          </p>
          <p className="mt-3 font-sans text-sm text-ink-soft">
            Entry-level Data Analyst · Business Intelligence · Greater Noida, India
          </p>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="#work"
              className="gradient-button group inline-flex items-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-semibold text-white transition-all"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={openAsk}
              className="inline-flex items-center gap-2 rounded-full border border-cobalt/45 bg-paper/70 px-5 py-3 font-sans text-sm font-medium text-ink transition-colors hover:bg-cobalt/[0.12]"
            >
              <Sparkles className="h-4 w-4 text-cobalt" />
              <span>Talk to Anushka</span>
            </button>
            <a
              href={PROFILE.resumeUrl}
              download="Anushka_Data_Analyst_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 font-sans text-sm text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
            >
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile proof strip */}
          <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl border border-line bg-paper/70 px-3.5 py-2.5 font-sans text-[11px] text-ink-muted lg:hidden">
            <span>
              <strong className="font-semibold text-ink">99,441</strong> orders analysed
            </span>
            <span className="text-line-strong">|</span>
            <span>
              <strong className="font-semibold text-ink">831</strong> at-risk customers
            </span>
            <span className="text-line-strong">|</span>
            <span>
              <strong className="font-semibold text-ink">360.56% → 1.98%</strong> Finance360 fix
            </span>
          </div>

          {/* Social chips */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper/50 px-3.5 py-2 font-sans text-xs text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper/50 px-3.5 py-2 font-sans text-xs text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper/50 px-3.5 py-2 font-sans text-xs text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper/50 px-3.5 py-2 font-sans text-xs text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
            >
              <Code2 className="h-3.5 w-3.5" />
              LeetCode
            </a>
          </div>
        </div>

        {/* Right: portrait */}
        <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.6rem] bg-[radial-gradient(circle_at_30%_20%,rgba(103,232,249,0.25),transparent_55%),radial-gradient(circle_at_75%_85%,rgba(168,85,247,0.3),transparent_55%)] blur-2xl"
            />
            <div className="gradient-border relative rounded-[2rem] p-2 shadow-glow">
              <div className="relative overflow-hidden rounded-[1.6rem] bg-paper">
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Anushka, Data Analyst based in Greater Noida, India"
                  width={1254}
                  height={1254}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/4.3] w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050816] via-[#050816]/55 to-transparent px-5 pb-5 pt-16">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    B.Tech CSE (Data Science) · 2027
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-ink">
                    Anushka
                  </p>
                </div>
              </div>
            </div>

            {/* Floating proof chips */}
            <div className="float-chip glass absolute -left-4 top-6 hidden rounded-xl px-3.5 py-2.5 sm:block lg:-left-10">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
                Finance360 audit
              </p>
              <p className="mt-0.5 font-display text-sm font-semibold text-ink">
                360.56% <span className="text-gradient">→ 1.98%</span>
              </p>
            </div>
            <div className="float-chip-delayed glass absolute -right-3 bottom-24 hidden rounded-xl px-3.5 py-2.5 sm:block lg:-right-8">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
                Verified cohort
              </p>
              <p className="mt-0.5 font-display text-sm font-semibold text-ink">
                99,441 <span className="text-ink-muted">orders</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
