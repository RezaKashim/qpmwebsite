import { site } from "@/lib/site";

type Props = {
  title?: string;
  text?: string;
  buttonLabel?: string;
  href?: string;
};

export default function CtaBand({
  title = "View Available Listings",
  text = "A variety of choices from condo apartments to detached houses. Find your dream home today.",
  buttonLabel = "Browse Listings",
  href = site.listingsUrl,
}: Props) {
  return (
    <section className="section section--dark">
      <div className="container cta-band">
        <span className="eyebrow">Find your dream home</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <a className="btn btn--primary" href={href} target="_blank" rel="noopener noreferrer">
          {buttonLabel}
        </a>
      </div>
    </section>
  );
}
