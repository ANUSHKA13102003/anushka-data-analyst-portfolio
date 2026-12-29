import { Github, GraduationCap, Linkedin, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EditorialReveal } from "@/components/MotionWrapper";

export function AboutSection() {
  return (
    <section id="about" className="relative border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <EditorialReveal className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/35 bg-cobalt/[0.08] px-3.5 py-1 font-sans text-xs font-medium text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
              About Me
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.9rem]">
              Analytical thinking meets{" "}
              <span className="text-gradient">careful investigation.</span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
              {PROFILE.about.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                Target roles & career interests
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.contact.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-line-strong bg-paper/60 px-3.5 py-1.5 font-sans text-xs text-ink-muted"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </EditorialReveal>

          <div className="space-y-5 lg:col-span-5">
            <EditorialReveal delay={0.06}>
              <div className="glass rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Portrait of Anushka"
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="h-20 w-20 rounded-xl border border-cobalt/30 object-cover object-top"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      Anushka
                    </h3>
                    <p className="mt-0.5 font-sans text-sm text-cobalt">
                      Data Analyst (Fresher) · Business Intelligence
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <a
                        href={PROFILE.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={PROFILE.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        aria-label="Email"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.12}>
              <div className="glass rounded-2xl p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt/[0.14] text-cobalt">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-teal/35 bg-teal/[0.08] px-3 py-1 font-sans text-[11px] text-teal-deep">
                    Expected 2027
                  </span>
                </div>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                  Education
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-ink">
                  {PROFILE.education.degree}
                </h3>
                <p className="mt-1 font-sans text-sm text-cobalt">
                  {PROFILE.education.institution}
                </p>
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {PROFILE.education.location}
                  </span>
                  <span className="text-ink-soft">{PROFILE.education.score}</span>
                </p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
