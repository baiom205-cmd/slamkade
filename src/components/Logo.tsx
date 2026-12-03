import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  showSlogan?: boolean;
}

export default function Logo({ size = "md", className = "", showSlogan = false }: LogoProps) {
  const sizeClasses = {
    sm: "text-2xl md:text-3xl",
    md: "text-4xl md:text-5xl",
    lg: "text-5xl md:text-7xl",
  };

  return (
    <Link href="/" className={`inline-flex flex-col items-start group ${className}`}>
      <span className={`logo-text ${sizeClasses[size]}`}>SLAMKADE</span>
      {showSlogan && <span className="mt-1 text-[9px] font-black uppercase tracking-[0.2em] text-yellow-400">Old school games. No ordinary rules.</span>}
    </Link>
  );
}
