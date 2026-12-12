import Button from "@/components/ui/button/Button";

export default function HomePage() {
  return (
    <main className="flex flex-1 items-center justify-center">
      <h1 className="text-2xl font-semibold">Massada Restaurant</h1>
      <Button variant="solid" intent="secondary" >Click me</Button>
    </main>
  );
}
