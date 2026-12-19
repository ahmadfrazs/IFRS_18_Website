"use client";
// "use client" means this part runs in the visitor's browser,
// so it can tell which page is open and highlight its link.

import Link from "next/link";
import { usePathname } from "next/navigation";

// The four pages of the site. To rename a menu item, change its label here.
const LINKS = [
  { href: "/", label: "Home" },
  { href: "/what-changes", label: "What changes" },
  { href: "/your-dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-title">
          IFRS 18 Ready
        </Link>
        <nav className="site-nav" aria-label="Main menu">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? "active" : undefined}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
