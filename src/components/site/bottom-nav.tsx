"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gamepad2, Heart, Trophy, User } from "lucide-react";
import { isActivePath } from "./nav-links";
import { cn } from "@/lib/cn";

const items = [
  { href: "/", label: "Giochi", icon: Gamepad2 },
  { href: "/classifica", label: "Classifica", icon: Trophy },
  { href: "/preferiti", label: "Preferiti", icon: Heart },
  { href: "/profilo", label: "Profilo", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigazione rapida"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-4">
        {items.map(({ href, label, icon: Icon }) => {
          const active = isActivePath(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-1 py-2 text-[11px] font-semibold",
                  active ? "text-neon-cyan" : "text-muted",
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
