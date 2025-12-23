import Link from "next/link";
import { Logo } from "./Logo";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blogs" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Contact info */}
        <div className="mb-12">
          <p className="text-white/50 text-sm mb-2">
            More ways to contact us: By sending an E-mail or Instagram for collaboration,
          </p>
          <p className="text-white/50 text-sm">
            Or call{" "}
            <a href="tel:+16199550105" className="text-white hover:underline">
              +1 (619) 955-0105
            </a>
          </p>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/50 text-sm">
              Copyright &copy; {currentYear} ComCreate Inc. All rights reserved.
            </p>

            {/* Navigation links */}
            <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              {footerLinks.map((link, index) => (
                <div key={link.href} className="flex items-center gap-4 md:gap-6">
                  <Link
                    href={link.href}
                    className="text-white/70 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                  {index < footerLinks.length - 1 && (
                    <span className="text-white/30 hidden md:inline">|</span>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
