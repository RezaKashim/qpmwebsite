import type { Metadata } from "next";
import { site } from "@/lib/site";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Rental Properties in Kingston, Ontario",
  description:
    "Find the best rental properties in Kingston, Gananoque, Odessa, Napanee, Belleville, Picton & Trenton — apartments, houses, condos and student housing.",
};

const popularSearches = [
  "Apartments for rent in Kingston under $1000",
  "1–5 bedroom homes for rent",
  "Kingston rentals near downtown or campus",
  "Pet-friendly and furnished options",
];

const resources = [
  { title: "How to Apply", image: "/images/resource-apply.jpg" },
  { title: "Maintenance Requests", image: "/images/resource-maintenance.jpg" },
  { title: "Rental Payments", image: "/images/resource-payments.jpg" },
];

export default function RentalPropertiesPage() {
  return (
    <>
      <section className="hero hero--page">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero__bg" src="/images/gallery-09.jpg" alt="" aria-hidden="true" />
        <div className="container">
          <div className="hero__inner">
            <h3>Secure your next home today</h3>
            <h1>Find the Best Rental Properties in Kingston &amp; Eastern Ontario</h1>
            <p>
              Whether you&apos;re looking for affordable apartments, rental houses,
              condos for rent, or student housing in Kingston, Gananoque, Odessa,
              Napanee, Belleville, Picton and Trenton — we make it easy to rent.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={site.listingsUrl} target="_blank" rel="noopener noreferrer">
                Start Your Search
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO + POPULAR SEARCHES */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">Your next home awaits</span>
              <h2>Looking for the perfect place to call home?</h2>
              <p className="lead">
                Whether you&apos;re searching for modern condos for rent in Kingston,
                spacious 2-bedroom apartments, or affordable student housing near
                Queen&apos;s University, we&apos;ve got you covered.
              </p>
              <p>
                Browse a wide selection of rental properties in Kingston, Ontario —
                including apartments, houses, and rooms for rent — all in one place.
                Easily filter by location, price, number of bedrooms, and amenities
                to find a place that fits your lifestyle and budget.
              </p>
              <h3 className="mt-1">Popular Rental Searches</h3>
              <ul className="checklist mt-1">
                {popularSearches.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="split__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/gallery-01.jpg" alt="Rental property interior in Kingston" />
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section section--cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">A glimpse inside</span>
            <h2>Explore Our Rental Properties</h2>
            <p className="lead">
              Discover a wide selection of rental properties in Kingston and nearby
              areas. From affordable apartments to spacious houses for rent, our
              listings are updated regularly.
            </p>
          </div>
          <Gallery />
          <div className="center mt-2">
            <a className="btn btn--outline-dark" href={site.listingsUrl} target="_blank" rel="noopener noreferrer">
              Start Your Search
            </a>
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Helpful guides</span>
            <h2>Important Resources</h2>
          </div>
          <div className="grid grid--3">
            {resources.map((r) => (
              <div className="resource" key={r.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.image} alt={r.title} />
                <h3>{r.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
