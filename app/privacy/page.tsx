import type { Metadata } from "next";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Quantum Property Management collects, uses and protects your personal information.",
};

export default function PrivacyPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "content", "privacy.html"), "utf8");
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Legal</span>
          <h1>Privacy Policy</h1>
        </div>
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </section>
  );
}
