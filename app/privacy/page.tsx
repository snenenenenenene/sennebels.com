import type { Metadata } from "next";
import { pageOpenGraph, pageTwitter, SITE_URL } from "../data/seo";
import { PERSON } from "../data/portfolio";
import { PageTitle } from "../components/section-header";
import { PageTransition } from "../components/transition";

const TITLE = "Privacy";
const DESCRIPTION = "What this site and my personal tools collect, and what they do with it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: pageOpenGraph("/privacy", `${TITLE} | ${PERSON.name}`, DESCRIPTION),
  twitter: pageTwitter(`${TITLE} | ${PERSON.name}`, DESCRIPTION),
};

const UPDATED = "9 December 2026";

const SECTIONS = [
  {
    title: "This website",
    body: "I count visits with PostHog, without cookies. Nothing is stored on your device, and I see pages, clicks and how far people scroll, not who you are. If you join a waitlist, I keep your email to tell you when that thing launches, and nothing else.",
  },
  {
    title: "My Google tools",
    body: "The Google app called OpenBot gws is a tool I wrote for myself. It reads my own Gmail, Drive and Calendar so my scripts can sort my mail. Nobody else signs in to it. It doesn't share or sell anything, and it only keeps what it needs to work.",
  },
  {
    title: "Questions",
    body: `Email me at ${PERSON.email} and I'll tell you what I hold about you, or delete it.`,
  },
] as const;

export default function Privacy() {
  return (
    <PageTransition>
      <main id="main" className="mx-auto flex w-full max-w-[1280px] flex-col px-6 pb-24 pt-28 md:px-12 lg:px-16">
        <PageTitle title="Privacy" lede={DESCRIPTION} />
        <p className="mt-5 text-callout text-ink-3">Last updated {UPDATED}.</p>
        <div className="mt-14 flex max-w-[720px] flex-col gap-10">
          {SECTIONS.map((section) => (
            <section key={section.title} className="flex flex-col gap-3">
              <h2 className="text-title2 font-medium text-ink">{section.title}</h2>
              <p className="text-body leading-[1.75] text-ink-2">{section.body}</p>
            </section>
          ))}
        </div>
      </main>
    </PageTransition>
  );
}
