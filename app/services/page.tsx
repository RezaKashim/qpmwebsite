import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceTabs from "@/components/ServiceTabs";
import WhyChoose from "@/components/WhyChoose";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Residential Property Management Services",
  description:
    "Full-service residential property management in Kingston, Ontario: acquisition & development, marketing, leasing & tenant placement, cleaning, management, and repairs & maintenance.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Comprehensive Solutions for Property Owners"
        title="Residential Property Management"
        subtitle="We go well beyond finding tenants and rent collection."
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Managing &amp; growing your property investments</span>
            <h2>From Acquisition &amp; Development to Leasing &amp; Property Management</h2>
          </div>
          <ServiceTabs />
        </div>
      </section>

      <WhyChoose />
      <CtaBand />
    </>
  );
}
