import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <Link className="rg-wordmark" href="/"><strong>WULG Research</strong><span>Reliability Gateway</span></Link>
          <p>The reliability layer between enterprise applications and AI models.</p>
          <div className="footer-status">Engineering preview · Active development</div>
        </div>
        <div><h3>Explore</h3><Link href="/platform">Platform</Link><Link href="/how-it-works">How it works</Link><Link href="/solutions">Solutions</Link></div>
        <div><h3>Developers</h3><Link href="/docs">Documentation</Link><Link href="/login">Console</Link><a href="https://github.com/wulgresearch-spec/dataplane-gateway" target="_blank" rel="noreferrer">Java backend</a></div>
        <div><h3>Company</h3><Link href="/contact">Contact & contributions</Link><a href="https://wulgresearch.com/" target="_blank" rel="noreferrer">WULG Research</a><a href="https://github.com/wulgresearch-spec" target="_blank" rel="noreferrer">GitHub</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} WULG Research · Reliability Gateway</span><span>Built for accountable AI.</span></div>
    </footer>
  );
}
