import Link from "next/link";
import { site, locations } from "@/lib/site";
import ServiceTabs from "@/components/ServiceTabs";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero__bg" src="/images/hero-home.jpg" alt="" aria-hidden="true" />
        <div className="container">
          <div className="hero__inner">
            <h3>End-to-End Property Management &amp; Rentals</h3>
            <h1>{site.tagline}</h1>
            <p>
              From property acquisition to development, property rentals and
              maintenance — we handle it all.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={site.listingsUrl} target="_blank" rel="noopener noreferrer">
                View Listings
              </a>
              <Link className="btn btn--outline" href="/services">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Who we are</span>
            <h2>About {site.legalName}</h2>
          </div>
          <div className="prose center">
            <p>
              At {site.legalName}, we specialize in property management Kingston
              homeowners and investors trust. With a focus on residential property
              management, we proudly serve Kingston, Ontario, and the surrounding
              areas. Whether you&apos;re searching for rental properties in Kingston,
              Ontario or looking for expert management for your home or rental
              portfolio, our experienced team is here to help.
            </p>
            <p>
              As one of the top-rated property management companies in Kingston, we
              bring local expertise, responsive service, and a full suite of property
              solutions.
            </p>
          </div>
        </div>
      </section>

      {/* HOW CAN WE HELP */}
      <section className="section section--cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Tailored to you</span>
            <h2>How Can We Help You?</h2>
          </div>
          <div className="paths">
            <div className="path">
              <h3>I&apos;m a Property Renter</h3>
              <p>
                Browse available rentals across Kingston and nearby communities and
                find a place that fits your lifestyle and budget.
              </p>
              <div className="btn-row">
                <Link className="btn btn--primary" href="/rental-properties">
                  View More
                </Link>
              </div>
            </div>
            <div className="path">
              <h3>I&apos;m a Property Owner</h3>
              <p>
                Hand off the day-to-day. We handle leasing, marketing, maintenance
                and management so you can collect passive income.
              </p>
              <div className="btn-row">
                <Link className="btn btn--primary" href="/services">
                  View More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Managing &amp; growing your property investments</span>
            <h2>From Acquisition &amp; Development to Leasing &amp; Management</h2>
          </div>
          <ServiceTabs />
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="section section--cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Where we operate</span>
            <h2>Discover Rental Properties Across Eastern Ontario</h2>
            <p className="lead">
              Explore our carefully curated selection of rental properties — from
              single-family homes to modern apartments in Kingston, Ontario and the
              surrounding communities.
            </p>
          </div>
          <div className="grid grid--4">
            {locations.map((loc) => (
              <div className="loc-card" key={loc.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={loc.image} alt={`Property management company ${loc.name}`} />
                <div className="loc-card__body">
                  <h3>{loc.name}</h3>
                  <p>{loc.blurb}</p>
                  <a href={loc.href} target="_blank" rel="noopener noreferrer">
                    View Listings →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand />

      {/* GALLERY */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">A glimpse inside</span>
            <h2>Find Your Dream Home</h2>
            <p className="lead">
              A variety of choices from condo apartments to detached houses.
            </p>
          </div>
          <Gallery />
        </div>
      </section>
    </>
  );
}
