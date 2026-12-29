"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Github, Linkedin, Menu, Sparkles, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.15, 0.4] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openAsk = () => {
    window.dispatchEvent(new CustomEvent("open-ask-anushka"));
    setMobileOpen(false);
  };

  const linkHref = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ivory/85 backdrop-blur-xl"
          : "border-b border-transparent bg-ivory/55 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-3.5 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="gradient-button flex h-9 w-9 items-center justify-center rounded-xl text-[13px] font-bold tracking-wide text-white">
            AS
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Anushka
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="ml-4 hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.id}
              href={linkHref(item.id)}
              className={`rounded-full px-3 py-1.5 font-sans text-[13px] transition-colors ${
                active === item.id && pathname === "/"
                  ? "bg-cobalt/[0.14] text-ink ring-1 ring-cobalt/40"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink sm:flex"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink sm:flex"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={openAsk}
            className="hidden items-center gap-1.5 rounded-full border border-cobalt/45 bg-cobalt/[0.1] px-3.5 py-2 font-sans text-xs font-semibold text-ink transition-colors hover:bg-cobalt/20 md:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-cobalt" />
            <span>Ask Anushka</span>
          </button>
          <a
            href={PROFILE.resumeUrl}
            download="Anushka_Data_Analyst_Resume.pdf"
            className="gradient-button hidden items-center gap-1.5 rounded-full px-3.5 py-2 font-sans text-xs font-semibold text-white sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-line bg-paper/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.id}
                  href={linkHref(item.id)}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 font-sans text-sm text-ink-muted transition-colors hover:bg-cobalt/10 hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex items-center gap-2 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={openAsk}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-cobalt/45 bg-cobalt/[0.1] px-4 py-2.5 font-sans text-xs font-semibold text-ink"
                >
                  <Sparkles className="h-3.5 w-3.5 text-cobalt" />
                  Ask Anushka
                </button>
                <a
                  href={PROFILE.resumeUrl}
                  download="Anushka_Data_Analyst_Resume.pdf"
                  className="gradient-button flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 font-sans text-xs font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Resume
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
