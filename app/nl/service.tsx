import type { Metadata } from "next";
import { PageTitle } from "../components/section-header";
import { PageTransition } from "../components/transition";
import { PERSON } from "../data/portfolio";
import { pageOpenGraph, pageTwitter, PERSON_ID, SITE_URL } from "../data/seo";

type Service = { path: string; title: string; description: string };

export function serviceMetadata({ path, title, description }: Service): Metadata {
  const fullTitle = `${title} | ${PERSON.name}`;
  return {
    title, description,
    alternates: { canonical: SITE_URL + path },
    openGraph: { ...pageOpenGraph(path, fullTitle, description), locale: "nl_BE" },
    twitter: pageTwitter(fullTitle, description),
  };
}

export function DutchService({ service, children }: { service: Service; children: React.ReactNode }) {
  const { title, description, path } = service;
  const schema = {
    "@context": "https://schema.org", "@type": "Service",
    name: title, description, url: SITE_URL + path,
    provider: { "@id": PERSON_ID }, areaServed: PERSON.country,
  };
  return (
    <PageTransition>
      <main id="main" lang="nl-BE" className="mx-auto flex w-full max-w-[1280px] flex-col px-6 pb-24 pt-28 md:px-12 lg:px-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <PageTitle title={title} lede={description} />
        <div className="mt-12 flex max-w-[62ch] flex-col gap-5 text-body leading-[1.75] text-ink-2 [&_a]:text-tone-blue [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-6 [&_h2]:font-display [&_h2]:text-title3 [&_h2]:text-ink">
          {children}
          <p><a href={`mailto:${PERSON.email}`}>Mail Senne over je project</a></p>
        </div>
      </main>
    </PageTransition>
  );
}
