import Link from "next/link";
import { hq, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="harbor-footer">
      <div className="harbor-footer-inner">
        <Link href="/" className="harbor-footer-brand">
          <span className="btw-mark" />
          <span>
            Bmore
            <span>Tech Week</span>
          </span>
        </Link>
        <div className="harbor-footer-meta">
          <div>
            <p>
              {hq.websiteUrl ? <a href={hq.websiteUrl} target="_blank" rel="noreferrer">{hq.venue}</a> : hq.venue}
              {hq.street && hq.cityLine ? (
                <>
                  <br />
                  <span className="hq-address">
                    {hq.street}
                    <br />
                    {hq.cityLine}
                  </span>
                </>
              ) : null}
            </p>
            {hq.mapsUrl ? <p><a href={hq.mapsUrl} target="_blank" rel="noreferrer">Directions to {hq.venue}</a></p> : null}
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
              <Link href="/speak">Speak</Link>
              <Link href="/corporate">Partner</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/conduct">Code of Conduct</Link>
            </nav>
            <p className="harbor-footer-copyright">© {site.year} Bmore Tech Week</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
