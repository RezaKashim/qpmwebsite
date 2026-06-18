// Central content + data for the Quantum Property Management site.
// All copy and figures are extracted from the original WordPress/Elementor site.

export const site = {
  name: "Quantum Property Management",
  legalName: "Quantum Property Management Inc.",
  tagline: "Trusted Property Management Services Since 1999",
  domain: "quantumpropertymanagement.ca",
  listingsUrl: "https://properties.quantumpropertymanagement.ca/",
  contact: {
    address: "445 Boxwood St, Kingston, ON K7M 9C4",
    email: "info@quantumpropertymanagement.ca",
    phone: "(613) 547-5428",
    phoneHref: "tel:+16135475428",
    linkedin: "https://www.linkedin.com/company/quantum-property-management-group",
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Rental Properties", href: "/rental-properties" },
  { label: "About Us", href: "/about" },
];

export type Service = {
  slug: string;
  tab: string;
  heading: string;
  image: string;
  items: string[];
};

export const services: Service[] = [
  {
    slug: "acquisition-development",
    tab: "Acquisition & Development",
    heading: "Residential Property Acquisition & Development",
    image: "/images/service-acquisition.jpg",
    items: [
      "Property Sourcing & Investment Opportunities",
      "Market Analysis & Property Evaluation",
      "Development Planning, Financing and Project Management",
      "Renovation Management and Contractors Monitoring",
    ],
  },
  {
    slug: "marketing-advertising",
    tab: "Marketing & Advertising",
    heading: "Attract More Tenants with Professional Marketing",
    image: "/images/service-marketing.jpg",
    items: [
      "Photography & Videography",
      "Engaging Listing Creation",
      "Online Advertising Campaigns",
      "Property Showings",
    ],
  },
  {
    slug: "leasing-tenant-placement",
    tab: "Leasing & Tenant Placement",
    heading: "Find the Right Tenants, Hassle-Free",
    image: "/images/service-leasing.jpg",
    items: [
      "Property Inspections",
      "Systematic Tenant Screening (Applications, Credit Reports, and Reference Checks)",
      "Lease Agreement, Securing Your Investment",
      "Move-In Coordination, Collecting Security Deposits and Onboarding",
    ],
  },
  {
    slug: "cleaning-unit-turnover",
    tab: "Cleaning & Unit Turnover",
    heading: "Move-In Ready, Every Time",
    image: "/images/service-cleaning.jpg",
    items: [
      "Professional Deep Cleaning",
      "Common Area Maintenance",
      "Post-Tenant Cleanups",
      "Regular Scheduled Cleaning Maintenance",
    ],
  },
  {
    slug: "leasing-management",
    tab: "Leasing Management",
    heading: "Your Investment, Professionally Managed",
    image: "/images/service-management.jpg",
    items: [
      "Rent Collection & Disbursement",
      "Tenant Relations, Handling Inquiries, Disputes, and Requests",
      "Lease Renewals & Rent Adjustments",
      "Legal Compliance & Evictions",
      "Routine checks for preventative maintenance",
    ],
  },
  {
    slug: "repairs-maintenance",
    tab: "Repairs & Maintenance",
    heading: "Keep Your Property in Top Shape",
    image: "/images/service-repairs.jpg",
    items: [
      "General Repairs – Plumbing, Electrical, Drywall, and More",
      "Lawn & Snow Maintenance",
      "Emergency Repairs for Urgent Issues",
      "Scheduled Maintenance & Preventative Checks",
    ],
  },
];

export const testimonials = [
  {
    quote:
      "Quantum is amazing to work with. Karim is very down to earth and listens to your needs and is always there to help. If you are looking for a rental talk to Karim as very helpful. Highly recommend this company for renting.",
    name: "Melissa Fanjoy",
    role: "Tenant",
  },
  {
    quote:
      "Excellent property manager. Always on top of tasks and always punctual. Highly recommend and very reasonable rates. Sociable and friendly.",
    name: "Andrew Mossad",
    role: "Property Owner",
  },
  {
    quote:
      "Amazing team! Couldn’t ask for a better Landlord. Karim and his team have been super helpful and professional throughout the entire application process & answered any questions I had. Would definitely recommend them!",
    name: "Julie Levesque",
    role: "Tenant",
  },
  {
    quote:
      "Thankful for this great company that rented to me when I needed to transition in life before buying my dream home. Thanks Karim!",
    name: "Maddison Shaver",
    role: "Tenant",
  },
  {
    quote:
      "Fabulous service. Karim and Reza in IT are quick to resolve any issue you have.",
    name: "Hockey Diva",
    role: "Tenant",
  },
];

export const locations = [
  {
    name: "Kingston",
    image: "/images/loc-kingston.jpg",
    blurb: "Discover Rental Properties in Kingston, Ontario",
    href: "https://properties.quantumpropertymanagement.ca/?query=kingston",
  },
  {
    name: "Gananoque",
    image: "/images/loc-gananoque.jpg",
    blurb: "Discover Rental Properties in Gananoque, Ontario",
    href: "https://properties.quantumpropertymanagement.ca/?query=gananoque",
  },
  {
    name: "Odessa",
    image: "/images/loc-loyalist.jpg",
    blurb: "Discover Rental Properties in Odessa, Ontario",
    href: "https://properties.quantumpropertymanagement.ca/?query=odessa",
  },
  {
    name: "Prince Edward County",
    image: "/images/loc-pec.jpg",
    blurb: "Discover Rental Properties in Prince Edward County",
    href: "https://properties.quantumpropertymanagement.ca/?query=prince-edward",
  },
];

export const team = [
  {
    name: "Karim Jamani",
    role: "Owner, President",
    image: "/images/team-karim.jpg",
    bio:
      "Experienced Owner with a demonstrated history of working in the residential real estate management industry. Skilled in Tenant Negotiation, Business Planning, Customer Service, and Tenant Retention. A strong entrepreneurship professional with a background in international and domestic transactions.",
    linkedin: "https://www.linkedin.com/in/karim-jamani-ab54134/",
    email: "info@quantumpropertymanagement.ca",
  },
  {
    name: "Reza Kashi",
    role: "Property Manager, Director of Marketing",
    image: "/images/team-reza.jpg",
    bio:
      "Reza Kashi, a PMP-certified professional, is a multifaceted professional educated in Civil Engineering. Reza’s passion for Generative AI and Digital Marketing drives his dedication to innovative solutions in project delivery.",
    linkedin: "https://www.linkedin.com/in/rezakashim/",
    email: "reza.kashi@quantumpropertymanagement.ca",
  },
];

export const whyChoose = [
  {
    title: "Local Expertise",
    text: "Proudly serving Kingston and surrounding areas since 1999.",
  },
  {
    title: "Comprehensive Services",
    text: "Leasing, management, marketing, maintenance, and development.",
  },
  {
    title: "Hassle-Free Ownership",
    text: "Let us handle everything while you collect passive income.",
  },
];

// Gallery: 39 property photos copied to /public/images/gallery-01..39.jpg
export const gallery = Array.from({ length: 39 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { src: `/images/gallery-${n}.jpg`, alt: `Quantum rental property photo ${i + 1}` };
});
