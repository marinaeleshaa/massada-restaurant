import NavbarSkeleton from "@/components/layouts/Navbar/NavbarSkeleton";
import HeroSectionSkeleton from "@/features/home/components/HeroSectionSkeleton";

export default function AppShellSkeleton() {
  return (
    <>
      <NavbarSkeleton />
      <main className="PageLayout">
        <HeroSectionSkeleton />
      </main>
    </>
  );
}
