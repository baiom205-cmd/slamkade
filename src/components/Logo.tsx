import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Logo({ size = "md", className = "" }: LogoProps) {
  const sizeClasses = {
    sm: "text-2xl md:text-3xl",
    md: "text-4xl md:text-5xl",
    lg: "text-5xl md:text-7xl",
  };

  return (
    <Link href="/" className={`inline-block group ${className}`}>
      <span
        className={`
          font-black uppercase tracking-tighter leading-none
          bg-gradient-to-b from-yellow-300 via-orange-500 to-red-600
          bg-clip-text text-transparent
          drop-shadow-[0_2px_0_#3a0a0a]
          [text-shadow:2px_2px_0_#1a0505,-1px_-1px_0_#ffcc00,0_0_20px_rgba(255,50,0,0.5)]
          transition group-hover:scale-[1.03]
          ${sizeClasses[size]}
        `}
        style={{
          WebkitTextStroke: "1px rgba(0,0,0,0.4)",
        }}
      >
        SLAMKADE
      </span>
    </Link>
  );
}
