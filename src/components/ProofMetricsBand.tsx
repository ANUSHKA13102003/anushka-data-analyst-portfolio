import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EditorialReveal } from "@/components/MotionWrapper";

export function ProofMetricsBand() {
  return (
    <section aria-label="Verified analytical proof metrics" className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROFILE.proofMetrics.map((metric, idx) => {
            const isDiscrepancy = Boolean(metric.correctedValue);
            return (
              <EditorialReveal key={metric.label} delay={idx * 0.08}>
                <Link
                  href={metric.href}
                  className="group glass block rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/40 hover:shadow-glow"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                      {metric.label}
                    </p>
                    <ArrowUpRight className="h-4 w-4 text-ink-soft transition-colors group-hover:text-cobalt" />
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-2 tabular-nums">
                    {isDiscrepancy ? (
                      <>
                        <span className="font-display text-2xl text-ink-soft line-through decoration-coral/70">
                          {metric.value}
                        </span>
                        <span className="text-sm text-ink-soft">→</span>
                        <span className="text-gradient font-display text-4xl font-semibold tracking-tight">
                          {metric.correctedValue}
                        </span>
                      </>
                    ) : (
                      <span className="text-gradient font-display text-4xl font-semibold tracking-tight">
                        {metric.value}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {metric.context}
                  </p>
                </Link>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
