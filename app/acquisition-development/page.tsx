import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WhyChoose from "@/components/WhyChoose";
import CtaBand from "@/components/CtaBand";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Acquisition & Development",
  description:
    "Residential property acquisition and development in Kingston, Ontario — property sourcing, market analysis, development planning, financing and renovation management.",
};

const acq = services.find((s) => s.slug === "acquisition-development")!;

export default function AcquisitionPage() {
  return (
    <>
      <PageHero
        eyebrow="Comprehensive Solutions for Property Owners"
        title="Acquisition & Development"
        subtitle="We go well beyond finding tenants and rent collection."
      />

      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={acq.image} alt={acq.heading} />
            </div>
            <div>
              <span className="eyebrow">Managing &amp; growing your investments</span>
              <h2>{acq.heading}</h2>
              <p className="lead">
                From sourcing the right opportunity to managing renovations and
                development, we help investors grow and improve their residential
                property portfolios across Kingston and Eastern Ontario.
              </p>
              <ul className="checklist mt-1">
                {acq.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <WhyChoose />
      <CtaBand
        title="Ready to grow your portfolio?"
        text="Let's talk about your next acquisition or development project."
        buttonLabel="View Listings"
      />
    </>
  );
}
