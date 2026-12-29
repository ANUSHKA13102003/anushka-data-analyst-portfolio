import Link from "next/link";
import { BarChart3, Code2, Database, Sparkles, TrendingUp } from "lucide-react";
import { SKILL_GROUPS } from "@/data/profile";
import { EditorialReveal } from "@/components/MotionWrapper";

const GROUP_ICONS: Record<string, typeof Database> = {
  sql: Database,
  python: Code2,
  bi: BarChart3,
  business: TrendingUp,
  ai: Sparkles,
};

const GROUP_ICON_TONE: Record<string, string> = {
  cobalt: "bg-cobalt/15 text-cobalt",
  teal: "bg-teal/15 text-teal-deep",
  amber: "bg-amber/15 text-amber-deep",
  coral: "bg-coral/15 text-coral-deep",
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <EditorialReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/35 bg-cobalt/[0.08] px-3.5 py-1 font-sans text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
            Skills & Technologies
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Tools backed by <span className="text-gradient">evidence.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            Every tagged skill links to the case study where it was actually applied — no
            made-up proficiency bars.
          </p>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? Database;
            const tone = GROUP_ICON_TONE[group.accent] ?? "bg-cobalt/15 text-cobalt";
            return (
              <EditorialReveal key={group.id} delay={idx * 0.05}>
                <div className="glass group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/40">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {group.category}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {group.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) =>
                      item.evidenceProjectSlug ? (
                        <Link
                          key={item.name}
                          href={`/projects/${item.evidenceProjectSlug}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-paper/60 px-2.5 py-1.5 font-sans text-[11px] text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                        >
                          {item.name}
                        </Link>
                      ) : (
                        <span
                          key={item.name}
                          className="inline-flex items-center rounded-lg border border-line bg-paper/40 px-2.5 py-1.5 font-sans text-[11px] text-ink-muted"
                        >
                          {item.name}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
