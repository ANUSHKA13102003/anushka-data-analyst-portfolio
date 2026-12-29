import { Briefcase, GraduationCap } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EditorialReveal } from "@/components/MotionWrapper";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <EditorialReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/35 bg-cobalt/[0.08] px-3.5 py-1 font-sans text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
            Experience
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Internship <span className="text-gradient">Timeline</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            Hands-on data science experience and academic foundation.
          </p>
        </EditorialReveal>

        <div className="relative mt-12 space-y-6 border-l border-line-strong/70 pl-6 sm:pl-10">
          {PROFILE.experience.map((exp) => (
            <EditorialReveal key={exp.company}>
              <div className="relative">
                <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-cobalt ring-4 ring-cobalt/20 sm:-left-[47px]" />
                <div className="glass rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt/15 text-cobalt">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink">
                          {exp.role}
                        </h3>
                        <p className="font-sans text-sm text-cobalt">{exp.company}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] text-ink-muted">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </EditorialReveal>
          ))}

          <EditorialReveal delay={0.06}>
            <div className="relative">
              <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-teal ring-4 ring-teal/20 sm:-left-[47px]" />
              <div className="glass rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/15 text-teal-deep">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {PROFILE.education.degree}
                      </h3>
                      <p className="font-sans text-sm text-cobalt">
                        {PROFILE.education.institution}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] text-ink-muted">
                    {PROFILE.education.period}
                  </span>
                </div>
                <p className="mt-4 text-sm text-ink-muted">
                  {PROFILE.education.score} · {PROFILE.education.location}
                </p>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
