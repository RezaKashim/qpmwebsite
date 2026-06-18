import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WhyChoose from "@/components/WhyChoose";
import CtaBand from "@/components/CtaBand";
import { team } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the Quantum Property Management Group — a team of dedicated professionals proudly serving Kingston, Ontario and surrounding areas since 1999.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Comprehensive Solutions for Property Owners"
        title="Quantum Property Management Group"
        subtitle="Get to know us a little more."
      />

      {/* MISSION */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Mission</span>
            <h2>People-First Property Management</h2>
          </div>
          <div className="prose center">
            <p>
              Since 1999, Quantum Property Management has been built on a simple
              idea: treat every property like our own and every tenant like a
              valued member of the community. We combine deep local knowledge of
              the Kingston market with responsive, hands-on service.
            </p>
            <p>
              From acquisition and development to leasing, marketing, maintenance
              and full-service management, our goal is to make property ownership
              effortless and renting a great experience — protecting your
              investment while delivering comfortable places to call home.
            </p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section section--cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Meet our team</span>
            <h2>A Team of Dedicated Professionals</h2>
          </div>
          <div className="grid grid--3" style={{ maxWidth: 820, margin: "0 auto" }}>
            {team.map((m) => (
              <article className="team-card" key={m.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.image} alt={m.name} />
                <div className="team-card__body">
                  <h3>{m.name}</h3>
                  <div className="team-card__role">{m.role}</div>
                  <p>{m.bio}</p>
                  <div className="team-card__links">
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}>
                      <svg width="18" height="18" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                        <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                      </svg>
                    </a>
                    <a href={`mailto:${m.email}`} aria-label={`Email ${m.name}`}>
                      <svg width="18" height="18" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
                        <path d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4 0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />
      <CtaBand />
    </>
  );
}
