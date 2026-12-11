export const mainNav = [
  { href: "/", label: "Gioca ora" },
  { href: "/classifica", label: "Classifica" },
  { href: "/categorie", label: "Categorie" },
  { href: "/tornei", label: "Tornei" },
] as const;

export function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
