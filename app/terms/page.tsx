import type { Metadata } from "next";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing the use of the Quantum Property Management website.",
};

export default function TermsPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "content", "terms.html"), "utf8");
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Legal</span>
          <h1>Terms &amp; Conditions</h1>
        </div>
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </section>
  );
}
