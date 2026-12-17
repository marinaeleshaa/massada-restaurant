import Footer from "@/components/layouts/Footer/Footer";
import Navbar from "@/components/layouts/Navbar/Navbar";

export default function WebsiteLayout({
  children,
}: LayoutProps<"/[locale]">) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
