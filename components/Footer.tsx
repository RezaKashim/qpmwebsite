import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo" src="/images/logo.png" alt="Quantum Property Management" />
            <p>
              End-to-end property management and rentals in Kingston, Ontario and
              surrounding areas. Trusted by homeowners, investors and tenants
              since 1999.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <a href={site.listingsUrl} target="_blank" rel="noopener noreferrer">
                  View Listings
                </a>
              </li>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms &amp; Conditions</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Get In Touch</h4>
            <p>{site.contact.address}</p>
            <ul>
              <li>
                Email:{" "}
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
              <li>
                Phone:{" "}
                <a href={site.contact.phoneHref}>{site.contact.phone}</a>
              </li>
              <li>
                <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </span>
          <span>Property Management in Kingston, Ontario</span>
        </div>
      </div>
    </footer>
  );
}
