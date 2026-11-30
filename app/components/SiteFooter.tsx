import { BECOME_COACH_HREF, BECOME_COACH_LABEL, SIGN_IN_HREF } from "../content/links";
import Link from "next/link";
import { MarkReversed } from "./Icons";

export function SiteFooter() {
  return (
    <footer className="footer">
      <MarkReversed className="footer-mark" />
      <p className="footer-wordmark">VoCordis</p>
      <p className="footer-tagline">Revealing Purpose</p>
      <div className="footer-links">
        <Link href="/methodology">Methodology</Link>
        <Link href="/organizations">For Organizations</Link>
        <Link href="/about">About</Link>
        <a href="mailto:contact@vocordis.com">Contact</a>
      </div>
      <div className="footer-links">
        <a href={SIGN_IN_HREF}>Sign in</a>
        <a href={BECOME_COACH_HREF}>{BECOME_COACH_LABEL}</a>
      </div>
      <div style={{ marginBottom: "1.5rem" }} />
      <p className="footer-small">
        © 2026 VoCordis. All rights reserved. · <Link href="/privacy">Privacy</Link>
      </p>
    </footer>
  );
}
