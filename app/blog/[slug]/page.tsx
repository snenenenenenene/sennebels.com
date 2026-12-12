import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES, articlePath } from "../../data/articles";
import { HIRE, PERSON } from "../../data/portfolio";
import { pageOpenGraph, pageTwitter, PERSON_ID, SITE_URL } from "../../data/seo";
import { INLINE_LINK } from "../../components/linked-text";
import { PageTitle } from "../../components/section-header";
import { PageTransition } from "../../components/transition";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `${SITE_URL}${articlePath(a.slug)}` },
    openGraph: { ...pageOpenGraph(articlePath(a.slug), `${a.title} | ${PERSON.name}`, a.description), type: "article" },
    twitter: pageTwitter(`${a.title} | ${PERSON.name}`, a.description),
  };
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    url: `${SITE_URL}${articlePath(a.slug)}`,
    author: { "@id": PERSON_ID },
  };

  return (
    <PageTransition>
      <main id="main" className="mx-auto flex w-full max-w-[1280px] flex-col px-6 pb-24 pt-28 md:px-12 lg:px-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <PageTitle title={a.title} lede={a.lead} />
        <p className="mt-5 text-callout text-ink-3">Last updated {a.updated}.</p>
        <div className="mt-14 flex max-w-[62ch] flex-col gap-10">
          {a.sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-3">
              <h2 className="text-title2 font-medium text-ink">{s.heading}</h2>
              <p className="text-body leading-[1.9] text-ink-2">{s.body}</p>
            </section>
          ))}
          <p className="text-body leading-[1.9] text-ink-2">
            Building an app and not sure which way to go? Email me what it needs to do, or read about{" "}
            <a href={HIRE.path} className={INLINE_LINK}>
              hiring a React Native developer
            </a>
            .
          </p>
        </div>
      </main>
    </PageTransition>
  );
}
