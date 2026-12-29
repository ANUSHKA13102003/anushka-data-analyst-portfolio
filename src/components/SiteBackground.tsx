export function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ivory"
    >
      <div className="editorial-grid-bg absolute inset-0 opacity-70" />
      <div className="orb-drift absolute -left-32 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.34),transparent_65%)] blur-3xl" />
      <div className="orb-drift-reverse absolute right-[-12%] top-[18%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.26),transparent_65%)] blur-3xl" />
      <div className="orb-drift-reverse absolute bottom-[-18%] left-[18%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16),transparent_65%)] blur-3xl" />
    </div>
  );
}
