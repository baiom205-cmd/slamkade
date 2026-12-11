import Link from "next/link";
import { Joystick } from "lucide-react";
import { cn } from "@/lib/cn";

interface LogoProps {
  variant?: "stacked" | "inline";
  className?: string;
  href?: string;
}

export function Logo({ variant = "inline", className, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="SlamKade - Home"
      className={cn("flex shrink-0 items-center gap-2 font-pixel leading-none", className)}
    >
      <Joystick className={cn("text-neon-pink", variant === "stacked" ? "size-7" : "size-5")} aria-hidden="true" />
      {variant === "stacked" ? (
        <span className="flex flex-col gap-1">
          <span className="text-[11px] tracking-widest text-neon-cyan">SLAM</span>
          <span className="logo-80 text-lg">KADE</span>
        </span>
      ) : (
        <span className="flex items-center text-xs sm:text-sm">
          <span className="text-neon-cyan">SLAM</span>
          <span className="logo-80">KADE</span>
        </span>
      )}
    </Link>
  );
}
