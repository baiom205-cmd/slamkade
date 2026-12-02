import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showSlogan?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "text-2xl md:text-3xl",
  md: "text-3xl md:text-4xl",
  lg: "text-5xl md:text-6xl lg:text-7xl",
  xl: "text-6xl md:text-7xl lg:text-8xl",
};

export default function Logo({ size = "md", showSlogan = false, className = "" }: LogoProps) {
  return (
    <Link href="/" className={`inline-block group ${className}`}>
      <div className="flex flex-col items-start">
        <span
          className={`logo-text ${sizeClasses[size]} leading-none tracking-tighter select-none`}
          style={{ fontFamily: "Impact, Haettenschweiler, 'Arial Black', sans-serif" }}
        >
          SLAMKADE
        </span>
        {showSlogan && (
          <span className="mt-1 text-[10px] md:text-xs font-bold tracking-[0.25em] text-yellow-400/90 uppercase">
            OLD SCHOOL GAMES. NO ORDINARY RULES.
          </span>
        )}
      </div>
    </Link>
  );
}
