import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, HandHeart, Heart, MapPin, Quote } from "lucide-react";
import { HomeHero } from "@/components/home/HomeHero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Counter } from "@/components/ui/Counter";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { LotusDivider, LotusMark, MandalaRing, Om } from "@/components/decor/Ornaments";
import {
  aartiTimings,
  devPlan,
  faqs,
  founder,
  home,
  services,
  stats,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Mission quote */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <Om className="mx-auto mb-4 block text-3xl text-saffron-500" />
            <p className="text-balance font-display text-2xl leading-snug text-maroon-800 sm:text-3xl">
              {home.missionQuote}
            </p>
            <LotusDivider className="mt-7" />
          </Reveal>
        </div>
      </section>

      {/* Stats band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-maroon-800 to-maroon-900 py-16">
        <MandalaRing className="absolute -right-20 -top-16 h-72 w-72 text-gold-400/20" spin />
        <MandalaRing className="absolute -bottom-24 -left-16 h-72 w-72 text-saffron-300/15" spin />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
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

      {/* Seva — over parallax mountains */}
      <section id="seva" className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/parallax-mountains.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-maroon-900/85 via-maroon-900/80 to-maroon-900/90" />
        </div>

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-script text-2xl text-gold-300 sm:text-3xl">
              {home.decadeScript}
            </p>
            <h2 className="mt-2 text-balance text-3xl !text-white sm:text-4xl lg:text-[2.6rem]">
              {home.decadeLine}
            </h2>
            <LotusDivider className="mt-5" tone="cream" />
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-7 md:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.slug}>
                <article className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.1]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/70 via-transparent to-transparent" />
                    <h3 className="absolute bottom-4 left-5 font-display text-2xl !text-gold-300 drop-shadow">
                      {s.title}
                    </h3>
                  </div>
                  <div className="p-6">
                    <p className="text-sm font-semibold uppercase tracking-wide text-saffron-300">
                      {s.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-cream-100/80">
                      {s.blurb}
                    </p>
                    <Link
                      href="/donate"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-300 transition-colors hover:text-white"
                    >
                      Read More &amp; Donate
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Founder */}
      <section className="relative overflow-hidden bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <Reveal direction="right" className="relative order-2 lg:order-1">
            <div className="ring-dotted-gold absolute -left-4 -top-4 h-40 w-40 rounded-3xl opacity-50" />
            <MandalaRing className="absolute -bottom-10 -right-6 h-44 w-44 text-saffron-300/40" spin />
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-b from-saffron-100 to-cream-200 shadow-[0_40px_80px_-34px_rgba(58,15,17,0.55)]">
              <Image
                src={founder.portrait}
                alt={founder.name}
                width={570}
                height={755}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow={founder.eyebrow}
              title={founder.name}
              align="left"
            />
            <Reveal delay={0.1}>
              {founder.intro.map((p) => (
                <p key={p} className="mt-4 text-pretty leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
              <blockquote className="mt-6 rounded-2xl border-l-4 border-saffron-500 bg-saffron-50/70 p-5 font-display text-lg italic leading-relaxed text-maroon-800">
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

      {/* Gallery strip */}
      <section className="bg-cream-100 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Moments of Seva"
            title="Glimpses of Devotion in Action"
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
        </div>
      </section>

      {/* Aarti timings + Visit */}
      <section className="bg-cream py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <Reveal className="lg:col-span-7">
            <p className="font-script text-2xl text-temple-green sm:text-3xl">
              Darshan &amp; Aarti
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl">Daily Aarti Timings</h2>
            <LotusDivider className="mt-5 !justify-start" />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {aartiTimings.map((a) => (
                <div
                  key={a.name}
                  className="flex items-center justify-between gap-4 rounded-xl border border-sand/60 bg-white px-5 py-4 transition-colors hover:border-saffron-300"
                >
                  <span className="flex items-center gap-3 font-medium text-maroon-800">
                    <Clock className="h-4 w-4 text-saffron-500" />
                    {a.name}
                  </span>
                  <span className="whitespace-nowrap font-semibold text-saffron-600">{a.time}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-maroon-800 to-maroon-900 p-8 text-cream-100">
              <MandalaRing className="absolute -right-10 -top-10 h-44 w-44 text-gold-400/20" spin />
              <LotusMark className="h-7 w-12 text-gold-400" />
              <h3 className="mt-4 font-display text-2xl !text-white">
                Visit the Samsthana
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-100/80">
                Seek the blessings of the world’s biggest 7-feet marble idol of Shri
                Shirdi Sai Baba. Devotees from across Karnataka gather here in peace and
                devotion.
              </p>
              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-saffron-300" />
                  Bangalore · Hassan · Chitradurga · Mysore
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 text-saffron-300" />
                  Open daily from 6:30 AM to 9:30 PM
                </li>
              </ul>
              <Link
                href="/donate"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 px-6 py-3 text-sm font-semibold text-maroon-900 transition-transform hover:-translate-y-0.5"
              >
                <Heart className="h-4 w-4 fill-current" /> Offer Seva
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-cream-100 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Recently asked questions"
              title="Devotees frequently ask us"
              align="left"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty leading-relaxed text-ink-soft">
                Sai devotees often reach out with questions regarding donations, temple
                operations, and activities. We strive to provide transparent, informative
                answers so that everyone feels well-informed and empowered to engage in our
                spiritual community.
              </p>
              <Link
                href="/donate"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 px-6 py-3.5 text-sm font-semibold text-maroon-900 transition-transform hover:-translate-y-0.5"
              >
                <HandHeart className="h-4 w-4" /> Learn How to Get Help
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <FaqAccordion items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saffron-500 via-saffron-600 to-maroon-700 py-20">
        <Om className="absolute left-6 top-1/2 -translate-y-1/2 text-[12rem] text-white/10" />
        <MandalaRing className="absolute -right-16 -bottom-16 h-72 w-72 text-white/10" spin />
        <div className="relative mx-auto max-w-3xl px-5 text-center text-white sm:px-8">
          <Reveal>
            <Quote className="mx-auto h-8 w-8 text-gold-300" />
            <p className="mt-4 text-balance font-display text-3xl leading-snug sm:text-4xl">
              True worship is service to humanity.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-white/85">
              Join hands with Sai Samsthana. Your contribution becomes a meal served, an
              elder cared for, and a child’s future secured.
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
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
