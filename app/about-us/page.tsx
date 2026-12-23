import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Heart,
  HeartHandshake,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Counter } from "@/components/ui/Counter";
import {
  CornerFlourish,
  LotusDivider,
  LotusMark,
  MandalaRing,
  Om,
} from "@/components/decor/Ornaments";
import { about, founder, stats } from "@/lib/content";

export const metadata = {
  title: "About Us",
  description:
    "Shirdi Sri Sai Samsthana Trust — a spiritual and service-oriented organisation devoted to the teachings of Shirdi Sai Baba, guided by Dr. Pujya Sri Gurumurthy Guruji.",
};

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        subtitle={about.lead[0]}
        crumb="About Us"
      />

      {/* Intro — lead beside framed image + idol blockquote */}
      <section className="overflow-hidden bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <Reveal direction="right" className="relative">
            <div className="ring-dotted-gold absolute -left-4 -top-4 h-40 w-40 rounded-3xl opacity-60" />
            <CornerFlourish className="absolute -bottom-6 -right-6 h-28 w-28 text-saffron-300/50" />
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-[0_40px_80px_-34px_rgba(58,15,17,0.55)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about-hero.jpg"
                  alt="Shirdi Sri Sai Samsthana Trust"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="A Spiritual Family Rooted in Seva"
              align="left"
            />
            <Reveal delay={0.1}>
              {about.lead.map((p) => (
                <p
                  key={p}
                  className="mt-4 text-pretty leading-relaxed text-ink-soft"
                >
                  {p}
                </p>
              ))}
              <blockquote className="mt-7 flex gap-4 rounded-2xl border-l-4 border-saffron-500 bg-saffron-50/70 p-5">
                <Quote className="mt-1 h-6 w-6 shrink-0 text-saffron-500" />
                <p className="font-display text-lg italic leading-relaxed text-maroon-800">
                  {about.idolQuote}
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Founder & Guiding Force */}
      <section className="relative overflow-hidden bg-cream-100 py-20 md:py-28">
        <Om className="absolute right-8 top-16 hidden text-8xl text-maroon-700/5 md:block" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <Reveal direction="right" className="relative order-2 lg:order-1">
            <div className="ring-dotted-gold absolute -right-4 -top-4 h-44 w-44 rounded-3xl opacity-50" />
            <MandalaRing
              className="absolute -bottom-10 -left-6 h-44 w-44 text-saffron-300/40"
              spin
            />
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-b from-saffron-100 to-cream-200 shadow-[0_40px_80px_-34px_rgba(58,15,17,0.55)]">
              <Image
                src={founder.portrait}
                alt={about.founderName}
                width={570}
                height={755}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow={about.founderEyebrow}
              title={about.founderName}
              align="left"
            />
            <Reveal delay={0.1}>
              {about.founderBody.map((p) => (
                <p
                  key={p}
                  className="mt-4 text-pretty leading-relaxed text-ink-soft"
                >
                  {p}
                </p>
              ))}
              <blockquote className="mt-6 rounded-2xl border-l-4 border-saffron-500 bg-white p-5 font-display text-lg italic leading-relaxed text-maroon-800 shadow-sm">
                {founder.highlight}
              </blockquote>
              <Link
                href="/pujya-sri-gurumurthy-guruji"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-saffron-500 to-maroon-700 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(106,29,32,0.8)] transition-transform hover:-translate-y-0.5"
              >
                Know More About Guruji
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-maroon-800 to-maroon-900 py-16 md:py-20">
        <MandalaRing
          className="absolute -right-20 -top-16 h-72 w-72 text-gold-400/20"
          spin
        />
        <MandalaRing className="absolute -bottom-24 -left-16 h-72 w-72 text-saffron-300/15" spin />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <LotusMark className="mx-auto h-7 w-12 text-gold-400" />
            <h2 className="mt-4 text-balance text-3xl !text-white sm:text-4xl">
              A Decade of Devotion, Measured in Lives Touched
            </h2>
            <LotusDivider className="mt-5" tone="cream" />
          </Reveal>
          <StaggerGroup className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s) => (
              <StaggerItem key={s.label} className="text-center">
                <p className="font-display text-4xl font-semibold text-gold-300 sm:text-5xl">
                  <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-cream-100/80">{s.label}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Connected Trusts */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="A United Family of Trusts"
            title="Our Connected Trusts"
            subtitle={about.trustsIntro}
          />
          <StaggerGroup className="mt-14 grid gap-7 sm:grid-cols-2">
            {about.connectedTrusts.map((t, i) => (
              <StaggerItem key={t.name}>
                <article className="card-soft group flex h-full flex-col rounded-3xl border border-sand/60 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-saffron-300">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-100 to-cream-200 text-saffron-600 transition-colors group-hover:from-saffron-200">
                      {i % 2 === 0 ? (
                        <LotusMark className="h-7 w-10" />
                      ) : (
                        <Om className="text-2xl" />
                      )}
                    </span>
                    <h3 className="font-display text-xl leading-snug text-maroon-800">
                      {t.name}
                    </h3>
                  </div>
                  <p className="mt-5 text-pretty text-sm leading-relaxed text-ink-soft">
                    {t.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* The Devoted Pillars — trustees */}
      <section className="bg-cream-100 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Hands That Serve"
            title="The Devoted Pillars"
            subtitle="The dedicated trustees who carry forward Guruji's vision of seva and devotion every single day."
          />
          <StaggerGroup className="mx-auto mt-14 grid max-w-4xl gap-10 sm:grid-cols-3">
            {about.trustees.map((person) => (
              <StaggerItem key={person.name} className="text-center">
                <div className="group relative mx-auto w-fit">
                  <div className="ring-dotted-gold absolute -inset-2 rounded-full opacity-60" />
                  <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-white shadow-[0_24px_50px_-22px_rgba(58,15,17,0.5)]">
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      sizes="176px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </div>
                <h3 className="mt-6 font-display text-xl text-maroon-800">
                  {person.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-saffron-600">
                  {person.role}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Core Values */}
      <section className="relative overflow-hidden bg-cream py-20 md:py-28">
        <MandalaRing className="absolute -left-24 top-10 h-72 w-72 text-saffron-300/15" spin />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="What Guides Us"
            title="Our Core Values"
            subtitle="The timeless principles that shape every offering, every meal, and every act of service at Sri Sai Samsthana."
          />
          <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.coreValues.map((value) => (
              <StaggerItem key={value.title}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-sand/60 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-saffron-300">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-700 text-white shadow-[0_10px_22px_-10px_rgba(106,29,32,0.8)]">
                    <Check className="h-5 w-5" strokeWidth={3} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-maroon-800">
                      {value.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                      {value.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
            <StaggerItem>
              <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-saffron-100 to-cream-200 p-6 text-center">
                <Sparkles className="h-7 w-7 text-saffron-600" />
                <p className="font-script text-2xl text-temple-green">
                  Shraddha &amp; Saburi
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Faith and patience — the eternal foundation of Baba&rsquo;s path.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Join Hands — closing CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saffron-500 via-saffron-600 to-maroon-700 py-20 md:py-24">
        <Om className="absolute left-6 top-1/2 -translate-y-1/2 text-[12rem] text-white/10" />
        <MandalaRing
          className="absolute -bottom-16 -right-16 h-72 w-72 text-white/10"
          spin
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center text-white sm:px-8">
          <Reveal>
            <HeartHandshake className="mx-auto h-9 w-9 text-gold-300" />
            <p className="mt-4 text-balance font-display text-3xl leading-snug sm:text-4xl">
              {about.joinQuote}
            </p>
            <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-white/85">
              {about.joinBody}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-maroon-800 transition-transform hover:-translate-y-0.5"
              >
                <Heart className="h-4 w-4 fill-current text-saffron-600" /> Donate
                Now
              </Link>
              <Link
                href="/become-volunteer"
                className="inline-flex items-center gap-2 rounded-full border border-white/60 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <ShieldCheck className="h-4 w-4" /> Become a Volunteer
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
