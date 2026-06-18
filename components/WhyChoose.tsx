import { whyChoose, site } from "@/lib/site";

export default function WhyChoose() {
  return (
    <section className="section section--secondary">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Why partner with us</span>
          <h2>Why Choose Quantum Property Management?</h2>
        </div>
        <div className="why-grid">
          {whyChoose.map((w, i) => (
            <div className="why" key={w.title}>
              <span className="num">0{i + 1}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
        <div className="center mt-2">
          <a className="btn btn--primary" href={`mailto:${site.contact.email}`}>
            Contact Now
          </a>
        </div>
      </div>
    </section>
  );
}
