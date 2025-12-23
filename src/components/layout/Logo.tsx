import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "icon" | "wide";
}

export function Logo({ className, variant = "icon" }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center", className)}>
      {variant === "wide" ? (
        <Image
          src="/images/branding/wide-logo.png"
          alt="ComCreate"
          width={150}
          height={40}
          className="h-8 w-auto"
          priority
        />
      ) : (
        <Image
          src="/images/branding/logo.png"
          alt="ComCreate"
          width={40}
          height={40}
          className="h-10 w-10"
          priority
        />
      )}
    </Link>
  );
}
