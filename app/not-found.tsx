import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="Jai Sai Ram"
        title="Page Not Found"
        subtitle="The page you are looking for may have moved or no longer exists."
        crumb="Page Not Found"
      />
      <div className="flex flex-wrap justify-center gap-4 bg-cream px-5 pt-12">
        <Button href="/">Return Home</Button>
        <Button href="/donate" variant="outline">
          Donate
        </Button>
      </div>
    </>
  );
}
