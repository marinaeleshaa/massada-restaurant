export default function NavbarSkeleton() {
  return (
    <header className="fixed inset-x-0 top-0 z-(--z-sticky)">
      <div className="mx-auto grid h-14 w-full max-w-[85%] grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center gap-2 justify-self-start">
          <div className="h-16 w-16 animate-pulse rounded-md bg-accent/40" />
          <div className="h-4 w-24 animate-pulse rounded-full bg-accent/70" />
        </div>
        <div className="hidden items-center gap-6 md:flex">
          <div className="h-3 w-12 animate-pulse rounded-full bg-accent/70" />
          <div className="h-3 w-12 animate-pulse rounded-full bg-accent/70" />
          <div className="h-3 w-14 animate-pulse rounded-full bg-accent/70" />
          <div className="h-3 w-16 animate-pulse rounded-full bg-accent/70" />
        </div>
        <div className="flex items-center justify-self-end gap-2">
          <div className="size-9 animate-pulse rounded-full bg-accent/50" />
          <div className="h-9 w-20 animate-pulse rounded-full bg-accent" />
        </div>
      </div>
    </header>
  );
}
