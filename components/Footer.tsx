import { PassAction } from "./PassAction";
import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="harbor-footer">
      <div className="harbor-footer-inner">
        <Link href="/" className="harbor-footer-brand">
          <span className="btw-mark" />
          <span>
            Baltimore
            <span>Tech Week</span>
          </span>
        </Link>
        <div className="harbor-footer-meta">
          <div>
            <p><strong>{site.idea}</strong><br />{site.dates}<br />{site.where}</p>
            <PassAction id="footer-list" />
          </div>
          <div>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <nav className="harbor-footer-links" aria-label="Footer links">
              <a href={site.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <Link href="/about">About</Link>
              <Link href="/schedule">Festival Guide</Link>
              <Link href="/partners">Host a Session</Link>
              <Link href="/sponsors">Sponsor</Link>
              <Link href="/tickets">Attend</Link>
              <Link href="/community-events">Host a Community Event</Link>
              <Link href="/about#services">Local business &amp; service partners</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/conduct">Code of Conduct</Link>
            </nav>
            <p className="harbor-footer-copyright">© {site.year} Baltimore Tech Week</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
