export default function HeroSectionSkeleton() {
  return (
    <section className="relative grid h-[72vh] w-full self-stretch bg-accent/25 md:h-[80vh] md:grid-cols-2">
      <div className="relative z-10 flex flex-col items-start justify-center gap-2 px-6 pt-16 pb-28 md:px-12 md:pt-20">
        <div className="h-4 w-40 animate-pulse rounded-full bg-accent/70" />
        <div className="h-10 w-72 max-w-full animate-pulse rounded-md bg-accent" />
        <div className="h-4 w-64 max-w-full animate-pulse rounded-full bg-accent/60" />
        <div className="h-4 w-48 max-w-full animate-pulse rounded-full bg-accent/60" />
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <div className="h-11 w-32 animate-pulse rounded-full bg-accent" />
          <div className="h-11 w-32 animate-pulse rounded-full border-2 border-accent bg-accent/20" />
        </div>
      </div>
    </section>
  );
}
