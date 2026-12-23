import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Heart,
  Leaf,
  MapPin,
  Quote,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import {
  CornerFlourish,
  LotusDivider,
  LotusMark,
  MandalaRing,
  Om,
} from "@/components/decor/Ornaments";
import { devPlan } from "@/lib/content";

export const metadata = {
  title: "Developmental Plan",
  description:
    "Sai Samsthana's developmental plan — temples, Annadhana halls, schools, hospitals, and humanitarian projects led by Pujya Sri Gurumurthy Guruji to educate the poor and feed the hungry.",
};

export default function DevelopmentalPlanPage() {
  return (
    <>
      <PageHero
        eyebrow={devPlan.eyebrow}
        title={devPlan.title}
        subtitle={devPlan.lead}
        crumb="Developmental Plan"
      />

      {/* Philosophy — reflective, centered */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <Reveal>
            <Om className="mx-auto mb-5 block text-4xl text-saffron-500" />
            <h2 className="text-balance text-3xl leading-tight text-maroon-800 sm:text-4xl">
              {devPlan.philosophyHeading}
            </h2>
            <LotusDivider className="mt-6" />
            <p className="mt-7 text-pretty text-lg leading-relaxed text-ink-soft">
              {devPlan.philosophy}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Successfully Completed — highlight band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-maroon-800 to-maroon-900 py-20 md:py-28">
        <MandalaRing className="absolute -right-24 -top-16 h-80 w-80 text-gold-400/15" spin />
        <MandalaRing className="absolute -bottom-28 -left-20 h-72 w-72 text-saffron-300/10" spin />
        <Container>
          <Reveal>
            <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-gold-400/30 bg-white/[0.06] p-8 backdrop-blur sm:p-12">
              <CornerFlourish className="pointer-events-none absolute -right-2 -top-2 h-24 w-24 text-gold-400/30" />
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-maroon-900">
                <Sparkles className="h-4 w-4" /> Milestone Achieved
              </span>
              <h2 className="mt-5 font-display text-3xl !text-gold-300 sm:text-4xl">
                {devPlan.completed.heading}
              </h2>
              <p className="mt-4 flex items-start gap-3 text-sm font-medium text-cream-100/90">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-saffron-300" />
                {devPlan.completed.location}
              </p>
              <p className="mt-5 flex items-start gap-3 text-base leading-relaxed text-cream-100/85">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                {devPlan.completed.body}
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Upcoming at Bangalore — checklist / timeline */}
      <section className="bg-cream py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="The road ahead"
            title={devPlan.upcomingBangalore.heading}
            subtitle={devPlan.upcomingBangalore.intro}
          />
          <StaggerGroup className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2">
            {devPlan.upcomingBangalore.items.map((item) => (
              <StaggerItem key={item}>
                <article className="group flex h-full items-start gap-4 rounded-2xl border border-sand/60 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-saffron-300 hover:shadow-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-saffron-400 to-saffron-600 text-white shadow-[0_8px_18px_-8px_rgba(106,29,32,0.7)] transition-transform group-hover:scale-110">
                    <Check className="h-5 w-5" />
                  </span>
                  <p className="text-pretty leading-relaxed text-ink-soft">
                    {item}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Upcoming at Madikeri — calm nature card */}
      <section className="bg-cream-100 py-20 md:py-28">
        <Container>
          <Reveal>
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-temple-green/20 bg-gradient-to-br from-cream to-cream-200 p-8 shadow-[0_30px_70px_-40px_rgba(34,80,52,0.5)] sm:p-12">
              <Leaf className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 text-temple-green/10" />
              <LotusMark className="h-7 w-12 text-temple-green" />
              <p className="mt-5 font-script text-2xl text-temple-green sm:text-3xl">
                In the womb of mother nature
              </p>
              <h2 className="mt-1 text-balance text-3xl leading-tight text-maroon-800 sm:text-4xl">
                {devPlan.upcomingMadikeri.heading}
              </h2>
              <LotusDivider className="mt-6 !justify-start" />
              <p className="mt-7 text-pretty text-lg leading-relaxed text-ink-soft">
                {devPlan.upcomingMadikeri.body}
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Developments Towards the Public — 2-col lotus list */}
      <section className="bg-cream py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="A vision for the people"
            title={devPlan.publicDevelopments.heading}
            subtitle="Our long-term commitments to uplift communities across Karnataka — built patiently, with Baba's grace."
          />
          <StaggerGroup className="mt-14 grid gap-x-10 gap-y-5 md:grid-cols-2">
            {devPlan.publicDevelopments.items.map((item) => (
              <StaggerItem key={item}>
                <div className="flex items-start gap-4 border-b border-sand/60 pb-5">
                  <LotusMark className="mt-1 h-5 w-8 shrink-0 text-gold-500" />
                  <p className="text-pretty leading-relaxed text-ink-soft">
                    {item}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Programs — alternating feature rows */}
      <section className="relative overflow-hidden bg-cream-100 py-20 md:py-28">
        <Om className="absolute -left-8 top-10 text-[14rem] text-maroon-700/[0.04]" />
        <Container>
          <SectionHeading
            eyebrow="Seva in motion"
            title="Our Ongoing Programs"
            subtitle="Daily acts of devotion through which Sai Samsthana serves humanity in Baba's name."
          />
          <div className="mt-16 space-y-8">
            {devPlan.programs.map((program, i) => (
              <Reveal key={program.heading} direction={i % 2 === 0 ? "right" : "left"}>
                <article className="group relative grid items-stretch overflow-hidden rounded-3xl border border-sand/60 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md md:grid-cols-12">
                  <div
                    className={`flex items-center justify-center bg-gradient-to-br from-saffron-500 to-maroon-700 p-8 md:col-span-4 ${
                      i % 2 === 1 ? "md:order-2" : ""
                    }`}
                  >
                    <div className="text-center text-white">
                      <span className="font-display text-5xl font-semibold text-gold-300 sm:text-6xl">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <LotusMark className="mx-auto mt-4 h-6 w-12 text-gold-300/80" />
                    </div>
                  </div>
                  <div className="p-8 md:col-span-8 md:p-10">
                    <h3 className="font-display text-2xl text-maroon-800 sm:text-3xl">
                      {program.heading}
                    </h3>
                    <div className="rule-gold mt-4 h-px w-20" />
                    <p className="mt-5 text-pretty leading-relaxed text-ink-soft">
                      {program.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Photo gallery */}
      <section className="bg-cream py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Moments of Seva"
            title="Glimpses of the Mission"
            subtitle="Every plate served and every blessing shared is a prayer fulfilled."
          />
          <StaggerGroup className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {devPlan.gallery.map((g, i) => (
              <StaggerItem
                key={g.src}
                className={i === 0 ? "col-span-2 md:col-span-1" : ""}
              >
                <figure className="group relative aspect-square overflow-hidden rounded-2xl shadow-md">
                  <Image
                    src={g.src}
                    alt={g.caption}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-maroon-900/80 via-transparent to-transparent p-3 text-sm font-medium text-cream-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
                    {g.caption}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saffron-500 via-saffron-600 to-maroon-700 py-20">
        <Om className="absolute left-6 top-1/2 -translate-y-1/2 text-[12rem] text-white/10" />
        <MandalaRing className="absolute -right-16 -bottom-16 h-72 w-72 text-white/10" spin />
        <div className="relative mx-auto max-w-3xl px-5 text-center text-white sm:px-8">
          <Reveal>
            <Quote className="mx-auto h-8 w-8 text-gold-300" />
            <p className="mt-4 text-balance font-display text-3xl leading-snug sm:text-4xl">
              Drop by drop of water creates a sea.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-white/85">
              Your support builds temples, schools, and shelters — and feeds the
              hungry every single day. Join hands with Sai Samsthana to leave the
              world a little kinder than we found it.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-maroon-800 transition-transform hover:-translate-y-0.5"
              >
                <Heart className="h-4 w-4 fill-current text-saffron-600" /> Donate Now
              </Link>
              <Link
                href="/become-volunteer"
                className="inline-flex items-center gap-2 rounded-full border border-white/60 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Become a Volunteer
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
