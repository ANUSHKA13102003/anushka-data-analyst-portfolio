"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EditorialReveal } from "@/components/MotionWrapper";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const openAsk = () => window.dispatchEvent(new CustomEvent("open-ask-anushka"));

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <EditorialReveal>
          <div className="glass overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/35 bg-cobalt/[0.08] px-3.5 py-1 font-sans text-xs font-medium text-ink-muted">
                  <Mail className="h-3.5 w-3.5 text-cobalt" />
                  Get in touch
                </span>
                <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.9rem]">
                  Let&apos;s build something{" "}
                  <span className="text-gradient">meaningful together.</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
                  {PROFILE.contact.copy}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={openAsk}
                    className="gradient-button inline-flex items-center gap-2 rounded-full px-5 py-3 font-sans text-sm font-semibold text-white"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Talk to Anushka</span>
                  </button>
                  <a
                    href={PROFILE.resumeUrl}
                    download="Anushka_Data_Analyst_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 font-sans text-sm text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume</span>
                  </a>
                </div>
                <p className="mt-3 text-xs text-ink-soft">
                  Have questions about my work? Ask my portfolio assistant.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper/60 p-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block break-all font-sans text-[13px] font-medium text-ink hover:text-cobalt sm:text-sm"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line-strong px-2.5 py-1.5 font-sans text-xs text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-teal-deep" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper/60 p-4 transition-colors hover:border-cobalt/40"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt/15 text-cobalt">
                      <Github className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                        GitHub
                      </span>
                      <span className="font-sans text-sm font-medium text-ink">
                        github.com/ANUSHKA13102003
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-xs text-cobalt">Open ↗</span>
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper/60 p-4 transition-colors hover:border-cobalt/40"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/15 text-teal-deep">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                        LinkedIn
                      </span>
                      <span className="font-sans text-sm font-medium text-ink">
                        View LinkedIn profile
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-xs text-cobalt">Open ↗</span>
                </a>

                <a
                  href={`tel:${PROFILE.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-paper/60 p-4 text-ink-muted transition-colors hover:border-cobalt/40"
                >
                  <Phone className="h-4 w-4 text-amber-deep" />
                  <span className="font-sans text-sm">{PROFILE.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
