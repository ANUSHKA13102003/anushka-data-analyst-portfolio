import { Award, BadgeCheck } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EditorialReveal } from "@/components/MotionWrapper";

export function CredentialsSection() {
  return (
    <section id="certifications" className="relative border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <EditorialReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/35 bg-cobalt/[0.08] px-3.5 py-1 font-sans text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
            Certifications & Achievements
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Verified <span className="text-gradient">Credentials</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            Certifications and recognition taken directly from the resume.
          </p>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROFILE.certifications.map((cert, idx) => (
            <EditorialReveal key={cert.title} delay={idx * 0.06}>
              <div className="glass h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/40">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt/15 text-cobalt">
                  <BadgeCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-cobalt">
                  {cert.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {cert.focus}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>

        <EditorialReveal delay={0.12}>
          <div className="mt-5 flex flex-col items-start gap-4 rounded-2xl border border-amber/30 bg-amber/[0.06] p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber/15 text-amber-deep">
              <Award className="h-6 w-6" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber-deep">
                Achievement
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-ink">
                {PROFILE.achievement.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {PROFILE.achievement.detail}
              </p>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
