import Link from "next/link";

const links = [
  { href: "/platform", label: "Platform" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/solutions", label: "Solutions" },
  { href: "/docs", label: "Developers" },
];

export function SiteHeader() {
  return (
    <header className="site-header rg-header">
      <div className="rg-preview-bar">WULG Research · Reliability Gateway in <Link href="/platform">Engineering preview</Link></div>
      <div className="container header-content">
        <Link href="/" aria-label="WULG Research Reliability Gateway home" className="rg-wordmark">
          <strong>WULG Research</strong><span>Reliability Gateway</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link href="/login" className="header-signin">Console login</Link>
          <Link href="/contact" className="btn rg-header-contact">Contact us</Link>
        </div>
        <details className="mobile-menu">
          <summary>Menu</summary>
          <nav className="mobile-menu-panel" aria-label="Mobile navigation">
            {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            <Link href="/login">Console login</Link>
            <Link href="/contact">Contact us</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
