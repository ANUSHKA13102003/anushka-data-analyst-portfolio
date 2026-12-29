import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Github, Star } from "lucide-react";
import { FEATURED_CASE_STUDIES } from "@/data/projects";
import { ACCENT_STYLES } from "@/lib/accent";
import { EditorialReveal } from "@/components/MotionWrapper";
import { CaseStudy } from "@/types/portfolio";

function DomainProofMiniVisual({ project }: { project: CaseStudy }) {
  if (project.slug === "finance360") {
    return (
      <div className="rounded-xl border border-line bg-ivory p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
          Before / After DAX Filter Context
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-coral/30 bg-coral/[0.08] p-3">
            <p className="font-mono text-[10px] uppercase text-coral-deep">
              Incorrect Card
            </p>
            <p className="mt-1 font-display text-xl font-bold tabular-nums text-coral-deep line-through">
              360.56%
            </p>
            <p className="mt-0.5 text-[11px] text-ink-muted">5-yr sum / FY24</p>
          </div>
          <div className="rounded-lg border border-teal/35 bg-teal/[0.1] p-3">
            <p className="font-mono text-[10px] uppercase text-teal-deep">
              Verified FY25
            </p>
            <p className="mt-1 font-display text-xl font-bold tabular-nums text-ink">
              +1.98%
            </p>
            <p className="mt-0.5 text-[11px] text-ink-muted">SQL = Py = DAX</p>
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === "ecommerce-revenue-retention") {
    return (
      <div className="rounded-xl border border-line bg-ivory p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
          Delivery Impact on Customer Reviews (p &lt; 0.0001)
        </p>
        <div className="mt-3 space-y-2.5">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-medium text-ink">On-time orders (n=87,998)</span>
              <span className="inline-flex items-center gap-1 font-mono font-bold tabular-nums text-teal-deep">
                4.29 <Star className="h-3 w-3 fill-teal text-teal" />
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-line">
              <div className="h-full w-[85.8%] rounded-full bg-teal" />
            </div>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-medium text-ink">Late orders (n=7,826)</span>
              <span className="inline-flex items-center gap-1 font-mono font-bold tabular-nums text-coral-deep">
                2.57 <Star className="h-3 w-3 fill-coral text-coral" />
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-line">
              <div className="h-full w-[51.4%] rounded-full bg-coral" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === "retail-customer-winback") {
    return (
      <div className="rounded-xl border border-line bg-ivory p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
          Cancellation Rate After Outlier Audit
        </p>
        <div className="mt-3 flex items-center gap-4">
          <div className="flex-1">
            <p className="font-mono text-[10px] uppercase text-ink-soft">Headline</p>
            <p className="font-display text-2xl font-bold tabular-nums text-coral-deep">
              3.65%
            </p>
            <p className="text-[11px] text-ink-muted">£716.4K gross</p>
          </div>
          <span className="font-mono text-sm font-bold text-ink-soft">→</span>
          <div className="flex-1">
            <p className="font-mono text-[10px] uppercase text-ink-soft">Adjusted</p>
            <p className="font-display text-2xl font-bold tabular-nums text-teal-deep">
              2.43%
            </p>
            <p className="text-[11px] text-ink-muted">−2 bulk reversals</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-ivory p-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
        Verified Retrieval Pipeline
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-ink">
        {["PDF / OCR", "Chunk + Embed", "BM25 + RRF", "Gemini / Fallback"].map(
          (node, idx, arr) => (
            <span key={node} className="inline-flex items-center gap-1.5">
              <span className="rounded-md border border-amber/35 bg-paper px-2 py-1 font-mono text-[10.5px]">
                {node}
              </span>
              {idx < arr.length - 1 && <span className="text-amber-deep">→</span>}
            </span>
          )
        )}
      </div>
    </div>
  );
}

export function FeaturedProjectsSection() {
  return (
    <section id="work" className="border-b border-line bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <EditorialReveal className="flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
              Featured Case Studies
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              Impact through <span className="italic">investigation.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Four flagship repositories documented end-to-end: business question, SQL/DAX logic,
            verified metrics, real screenshots, and honest limitations.
          </p>
        </EditorialReveal>

        {/* Asymmetric editorial project showcases */}
        <div className="mt-14 space-y-20 sm:space-y-24">
          {FEATURED_CASE_STUDIES.map((project, index) => {
            const accent = ACCENT_STYLES[project.accent];
            const imageLeft = index % 2 === 1;

            return (
              <EditorialReveal key={project.slug}>
                <article
                  className={`grid grid-cols-1 items-center gap-8 rounded-[1.75rem] border border-line-strong bg-paper p-5 shadow-card sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10`}
                >
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-7 ${
                      imageLeft ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group relative block overflow-hidden rounded-2xl border border-line bg-ivory"
                    >
                      <div className="flex items-center justify-between border-b border-line bg-ivory px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                          <span className="font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
                            {project.primaryScreenshot.label}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-display text-[11px] font-semibold text-ink-muted transition-colors group-hover:text-cobalt">
                          Open Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <img
                        src={project.primaryScreenshot.src}
                        alt={project.primaryScreenshot.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </Link>
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-5 ${
                      imageLeft ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${accent.badge}`}
                      >
                        {project.number}
                      </span>
                      <span className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                        {project.domain}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-ink sm:text-3xl">
                      {project.shortTitle}
                    </h3>
                    <p className="mt-2 font-display text-sm font-medium text-ink-muted">
                      {project.businessProblem}
                    </p>

                    <div className="mt-5">
                      <DomainProofMiniVisual project={project} />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                      {project.keyFindingDetail}
                    </p>

                    {/* Stack */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-line bg-ivory px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-display text-xs font-semibold text-ivory transition-colors hover:bg-cobalt"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-4 py-2.5 font-display text-xs font-semibold text-ink transition-colors hover:border-ink"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-2.5 font-display text-xs font-semibold transition-colors ${accent.badge}`}
                        >
                          <span>Live App</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
