import Link from "next/link";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Community", href: "/community" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const SOCIAL = [
  { label: "GitHub", href: "https://github.com/Raj-max-pixal" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/raja-saranya-t-ba9545342/" },
  { label: "Instagram", href: "https://instagram.com/its.me_ra_s_12" },
];

export function ProjectsFooter() {
  return (
    <footer className="pg-footer">
      <div className="pg-container pg-footer-inner">
        <div className="pg-footer-brand">
          <Link href="/" className="pg-footer-logo">Raj Saranya</Link>
          <p>&ldquo;Code like a hacker, dream like a poet, love like a warrior.&rdquo;</p>
        </div>
        <nav aria-label="Footer" className="pg-footer-links">
          <ul>
            {NAV.map(l => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}
          </ul>
          <ul>
            {SOCIAL.map(l => (
              <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="pg-container pg-footer-bottom">
        <p>© 2026 Raj Saranya. All rights reserved.</p>
      </div>
    </footer>
  );
}
