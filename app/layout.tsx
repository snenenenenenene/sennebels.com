// app/layout.tsx
import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { FEATURED, HIRE, PERSON, SKILL_GROUPS } from "./data/portfolio";
import { SiteChrome } from "./components/site-chrome";
import { PostHogAnalytics } from "./components/analytics";
import { OKAPI_ID, PERSON_ID, pageOpenGraph, SITE_URL } from "./data/seo";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const TITLE = `${PERSON.name} | Freelance React Native developer, ${PERSON.locality}`;
/** Kept under 160 characters: past that, Google truncates it in the result. */
const DESCRIPTION =
  "Freelance React Native and web developer in Antwerp, Belgium. Six years of mobile, web and AI products in TypeScript, for Tomorrowland, Kaedim and Flanders.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sennebels.com"),
  title: {
    default: TITLE,
    template: `%s | ${PERSON.name}`,
  },
  description: DESCRIPTION,
  keywords: [
    "Senior Product Engineer",
    "Senior Software Engineer",
    "Full-Stack Engineer",
    "AI Engineer",
    "LLM Systems",
    "Retrieval-Augmented Generation",
    "React",
    "Next.js",
    "React Native",
    "Freelance React Native Developer",
    "TypeScript",
    "Three.js",
    "Senne Bels",
    "Antwerp Developer",
    "Belgium Developer",
  ],
  authors: [{ name: PERSON.name, url: "https://sennebels.com" }],
  creator: PERSON.name,
  publisher: PERSON.name,
  formatDetection: { email: false, telephone: false, address: false },
  openGraph: pageOpenGraph("", TITLE, DESCRIPTION),
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@snenenenene",
    images: ["/assets/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico" }],
  },
  alternates: {
    canonical: "https://sennebels.com",
    languages: { "en-GB": "https://sennebels.com" },
  },
  category: "technology",
};

// ProfilePage wrapping a Person is the snippet that does the most work on a portfolio:
// it is what lets a knowledge graph resolve "Senne Bels" to one entity.
// One @graph so the Person, Okapi Works and the work list reference each other by @id.
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: PERSON.name,
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: PERSON.name,
      jobTitle: PERSON.jobTitle,
      description: PERSON.summary,
      url: SITE_URL,
      image: `${SITE_URL}/assets/og.png`,
      email: `mailto:${PERSON.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: PERSON.locality,
        addressCountry: PERSON.country,
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "AP University of Applied Sciences",
      },
      worksFor: { "@id": OKAPI_ID },
      knowsAbout: SKILL_GROUPS.flatMap((g) => g.items.map((i) => i.name)),
      knowsLanguage: ["nl", "en", "fr"],
      sameAs: [PERSON.github, PERSON.linkedin, PERSON.x],
    },
    {
      "@type": "ProfessionalService",
      "@id": OKAPI_ID,
      name: "Okapi Works",
      url: SITE_URL,
      areaServed: PERSON.country,
      founder: { "@id": PERSON_ID },
      // The one service with its own page (its Service node lives there); the
      // rest is the web and AI work above. serviceType is not a property of
      // ProfessionalService, so the offer points at that Service instead.
      makesOffer: {
        "@type": "Offer",
        itemOffered: { "@id": `${SITE_URL}${HIRE.path}#service` },
      },
      description: HIRE.description,
    },
    {
      "@type": "ItemList",
      name: "Selected work",
      itemListElement: FEATURED.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          url: `${SITE_URL}/work/${project.slug}`,
          name: project.name,
          headline: project.title,
          description: project.description,
          author: { "@id": PERSON_ID },
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${hanken.variable} ${fraunces.variable}`}>
      <head>
        <meta name="theme-color" content="#F9F8F5" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#141110" media="(prefers-color-scheme: dark)" />
      </head>
      <body className="min-h-full bg-paper font-helvetihand">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Analytics />
        <PostHogAnalytics />
        <SiteChrome email={PERSON.email}>{children}</SiteChrome>
      </body>
    </html>
  );
}
