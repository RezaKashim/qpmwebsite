import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quantumpropertymanagement.ca"),
  title: {
    default: "Quantum Property Management | Kingston, Ontario",
    template: "%s | Quantum Property Management",
  },
  description:
    "Trusted residential property management in Kingston, Ontario since 1999. From acquisition and development to leasing, marketing, maintenance and rentals — we handle it all.",
  keywords: [
    "property management Kingston",
    "rental properties Kingston Ontario",
    "Kingston property management companies",
    "residential property management",
  ],
  openGraph: {
    title: "Quantum Property Management | Kingston, Ontario",
    description:
      "Trusted residential property management in Kingston, Ontario since 1999.",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={poppins.variable}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
