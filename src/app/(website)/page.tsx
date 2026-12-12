import Button from "@/components/ui/button/Button";
import SectionDivider from "@/components/ui/section-divider/SectionDivider";

export default function HomePage() {
  return (
    <main className="relative flex min-h-full flex-1 items-center justify-center pb-[120px]">
      <h1 className="text-2xl font-semibold">Massada Restaurant</h1>
      <Button variant="solid" intent="secondary">
        Click me
      </Button>

      <SectionDivider />
    </main>
  );
}
