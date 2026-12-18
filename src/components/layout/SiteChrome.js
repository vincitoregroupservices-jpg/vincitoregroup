"use client";
import { usePathname } from "next/navigation";

/** Renders public-site chrome (navbar, footer) everywhere except /admin. */
export default function SiteChrome({ children }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return children;
}
