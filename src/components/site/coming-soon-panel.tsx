import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export function ComingSoonPanel({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border bg-surface p-8 text-center">
      <Icon className="size-10 text-neon-pink" aria-hidden="true" />
      <p className="max-w-md text-pretty leading-relaxed text-muted">{text}</p>
      <Link href="/" className="neon-button rounded-md px-4 py-2 text-sm font-bold uppercase">
        Torna ai giochi
      </Link>
    </div>
  );
}
