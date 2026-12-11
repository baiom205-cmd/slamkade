import Link from "next/link";
import { Logo } from "./logo";
import { mainNav } from "./nav-links";

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-3 py-6 md:flex-row md:items-center md:justify-between md:px-6">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap gap-4">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-xs font-semibold uppercase text-muted hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="text-xs text-muted">Giochi originali nel browser. Zero download, 100% gratis.</p>
      </div>
    </footer>
  );
}
