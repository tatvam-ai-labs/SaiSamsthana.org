import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Page Not Found",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="Jai Sai Ram"
        title="Page Not Found"
        subtitle="The page you are looking for does not exist or has moved."
        crumb="Page Not Found"
      />
      <div className="flex flex-wrap justify-center gap-4 px-5 pt-14">
        <Link
          href="/"
          className="inline-flex items-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-700 px-7 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          Go to the Home Page
        </Link>
        <Link
          href="/donate"
          className="inline-flex items-center rounded-full border border-maroon-700/25 bg-white/60 px-7 py-4 text-sm font-semibold text-maroon-800 transition-colors hover:border-maroon-700/50 hover:bg-white"
        >
          Donate
        </Link>
      </div>
    </>
  );
}
