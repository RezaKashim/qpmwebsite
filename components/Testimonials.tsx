import { testimonials } from "@/lib/site";
import Stars from "./Stars";

export default function Testimonials() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Hear from our tenants &amp; landlords</span>
          <h2>Reliable property management &amp; comfortable living spaces</h2>
        </div>
      </div>
      <div className="container">
        <div className="testi-track">
          {testimonials.map((t) => (
            <figure className="testi" key={t.name}>
              <Stars />
              <p>“{t.quote}”</p>
              <cite>
                <b>{t.name}</b>
                <span>{t.role}</span>
              </cite>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
