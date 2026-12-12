import Navbar from "@/components/layouts/Navbar/Navbar";

export default function WebsiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
