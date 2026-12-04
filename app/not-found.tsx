import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "./components/section-header";

// The layout's metadata would otherwise give this page the home title,
// canonical and an indexable status.
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-[1280px] flex-col px-6 pb-24 pt-28 md:px-12 lg:px-16">
      <PageTitle title="Page not found" lede="That page does not exist, or it moved." />
      <Link
        href="/"
        className="mt-8 inline-flex w-fit min-h-tap items-center text-body font-medium text-tone-blue underline-offset-4 hover:underline"
      >
        Back to the home page
      </Link>
    </main>
  );
}
