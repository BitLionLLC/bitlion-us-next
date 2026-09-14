import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { COMPANY_URL, LEGAL_NAME, SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

const title = "Contact";
const description = `Get in touch with ${LEGAL_NAME} about SlowPulse, Budget Plant ID, Med Minder, Auto Dark Mode or Mostlink. Email ${SUPPORT_EMAIL} and a person will answer.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `${title} — ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} — ${SITE_NAME}`,
    description,
  },
};

export default function Contact() {
  return (
    <div className="container">
      <main className="App">
        <header className="header">
          <h1>Contact</h1>
          <p className="tagline">
            Support questions, bug reports, press, or anything else about our apps.
          </p>
        </header>

        <p className="prose">
          Email{" "}
          <a className="contact-email" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          . It reaches a person, not a queue, and we answer within a couple of
          business days.
        </p>

        <p className="prose">
          {LEGAL_NAME} is based in the United States. More about the company is at{" "}
          <a href={COMPANY_URL}>thebitlion.com</a>.
        </p>

        <p className="prose">
          <Link href="/">← Back to everything we make</Link>
        </p>

        <SiteFooter />
      </main>
    </div>
  );
}
