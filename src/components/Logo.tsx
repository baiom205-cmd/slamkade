import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showSlogan?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { width: 140, height: 48 },
  md: { width: 200, height: 70 },
  lg: { width: 320, height: 110 },
  xl: { width: 480, height: 160 },
};

export default function Logo({ size = "md", showSlogan = false, className = "" }: LogoProps) {
  const dims = sizeMap[size];

  return (
    <Link href="/" className={`inline-flex flex-col items-start group ${className}`}>
      <Image
        src="/logo/slamkade-logo.jpg"
        alt="SLAMKADE"
        width={dims.width}
        height={dims.height}
        className="object-contain drop-shadow-[0_0_12px_rgba(255,50,50,0.5)] transition group-hover:scale-[1.02]"
        priority
      />
      {showSlogan && (
        <span className="mt-1 text-[10px] md:text-xs font-bold tracking-[0.2em] text-yellow-400 uppercase">
          OLD SCHOOL GAMES. NO ORDINARY RULES.
        </span>
      )}
    </Link>
  );
}
