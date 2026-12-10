import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Logo({ size = "md", className = "" }: LogoProps) {
  const sizeClasses = {
    sm: "text-xl md:text-2xl",
    md: "text-3xl md:text-4xl",
    lg: "text-5xl md:text-6xl",
  };

  return (
    <Link href="/" aria-label="SlamKade homepage" className={`inline-flex items-center gap-2 group ${className}`}>
      <span aria-hidden="true" className="text-xl drop-shadow-[0_0_10px_rgba(255,59,189,.5)] md:text-2xl">🕹️</span>
      <span className={`bg-gradient-to-r from-cyan-200 via-fuchsia-400 to-pink-300 bg-clip-text font-black uppercase leading-none tracking-tighter text-transparent drop-shadow-[0_0_14px_rgba(255,59,189,.35)] transition group-hover:brightness-125 ${sizeClasses[size]}`}>
        SLAMKADE
      </span>
    </Link>
  );
}
