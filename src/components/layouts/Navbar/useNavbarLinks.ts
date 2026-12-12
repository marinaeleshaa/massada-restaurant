import { hasPermission } from "@/lib/permissions";
import { navbarLinks } from "@/components/layouts/Navbar/navbarLinks";

export function useNavbarLinks() {
  return navbarLinks.filter((link) => hasPermission(link.permission));
}
