import { site } from "@/lib/site";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  showInquiry?: boolean;
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image = "/images/hero-owners.jpg",
  showInquiry = true,
}: Props) {
  return (
    <section className="hero hero--page">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero__bg" src={image} alt="" aria-hidden="true" />
      <div className="container">
        <div className="hero__inner">
          {eyebrow && <h3>{eyebrow}</h3>}
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
          <div className="btn-row">
            <a className="btn btn--primary" href={site.listingsUrl} target="_blank" rel="noopener noreferrer">
              View Listings
            </a>
            {showInquiry && (
              <a className="btn btn--outline" href={`mailto:${site.contact.email}`}>
                Submit Inquiry
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
