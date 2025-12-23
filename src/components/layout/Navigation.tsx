"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavigationProps {
  className?: string;
}

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/services/web-design", label: "Web Design" },
  { href: "/services/seo", label: "SEO" },
  { href: "/services/advertising", label: "Advertising" },
  { href: "/services/branding", label: "Branding" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Navigation({ className }: NavigationProps) {
  return (
    <nav className={cn("hidden lg:flex items-center gap-6", className)}>
      {navigationLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm font-medium text-white/90 transition-colors hover:text-tech-blue"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export { navigationLinks };
