import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Quote, Sparkles } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineRail } from "@/components/ui/TimelineRail";
import {
  CornerFlourish,
  LotusDivider,
  LotusMark,
  MandalaRing,
  Om,
} from "@/components/decor/Ornaments";
import { gurujiPage } from "@/lib/content";

export const metadata = {
  title: "Pujya Sri Gurumurthy Guruji",
  description:
    "The sacred life story of Pujya Sri Gurumurthy Guruji — how Shirdi Sai Baba walked into his life and blessed him to spread Gnana, Dharma, and selfless service.",
};

export default function GurujiPage() {
  const [intro, ...rest] = gurujiPage.sections;
  const portraitOne = gurujiPage.portraits[0];
  const portraitTwo = gurujiPage.portraits[1];

  return (
    <>
      <PageHero
        eyebrow={gurujiPage.eyebrow}
        title={gurujiPage.title}
        subtitle={gurujiPage.lead}
        crumb="Pujya Sri Gurumurthy Guruji"
      />

      {/* Intro feature — framed portrait beside a welcome */}
      <section className="relative overflow-hidden bg-cream py-20 md:py-28">
        <Om className="absolute -right-6 top-10 hidden text-[10rem] text-saffron-300/15 lg:block" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <Reveal direction="right" className="relative">
            <div className="ring-dotted-gold absolute -left-4 -top-4 h-40 w-40 rounded-3xl opacity-50" />
            <MandalaRing
              className="absolute -bottom-10 -right-6 h-44 w-44 text-saffron-300/40"
              spin
            />
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-b from-saffron-100 to-cream-200 shadow-[0_40px_80px_-34px_rgba(58,15,17,0.55)]">
              <div className="relative aspect-[4/5]">
                <Image
                  src={portraitOne.src}
                  alt={portraitOne.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                  preload
                />
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Jai Sai Ram"
              title="A Saint Walking the Path of Service"
              align="left"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty leading-relaxed text-ink-soft">
                {gurujiPage.lead}
              </p>
              {intro.paras.map((p) => (
                <p key={p} className="mt-4 text-pretty leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
              <blockquote className="mt-6 rounded-2xl border-l-4 border-saffron-500 bg-saffron-50/70 p-5 font-display text-lg italic leading-relaxed text-maroon-800">
                “For the goodness of the entire world, sow the seed of Gnana,
                sermonize Dharma, and carry everyone towards the Satya Marg.”
              </blockquote>
              <div className="mt-7">
                <LotusDivider className="!justify-start" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Narrative — editorial / timeline reading experience */}
      <section className="relative overflow-hidden bg-cream-100 py-20 md:py-28">
        <CornerFlourish className="absolute left-0 top-0 h-40 w-40 text-gold-400/30" />
        <CornerFlourish className="absolute bottom-0 right-0 h-40 w-40 rotate-180 text-gold-400/30" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="The Sacred Story"
            title="How Shirdi Sai Baba Walked Into His Life"
            subtitle="A darshan remembered — narrated in the words and memory of Guruji himself."
          />

          <div className="relative mx-auto mt-16 max-w-3xl">
            {/* Central timeline rail */}
            <TimelineRail />

            <div className="space-y-12">
              {rest.map((s, i) => (
                <Reveal key={s.heading} delay={i * 0.04}>
                  <article className="relative sm:pl-16">
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1 hidden h-8 w-8 items-center justify-center rounded-full border border-gold-400/60 bg-cream text-saffron-600 shadow-sm sm:flex"
                    >
                      <LotusMark className="h-3.5 w-5" />
                    </span>

                    <p className="font-script text-xl text-temple-green">
                      Chapter {i + 1}
                    </p>
                    <h3 className="mt-1 font-display text-2xl text-maroon-800 sm:text-3xl">
                      {s.heading}
                    </h3>
                    <div className="mt-4 space-y-4 text-pretty leading-relaxed text-ink-soft">
                      {s.paras.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    {/* Intersperse a portrait after the second chapter */}
                    {i === 1 && (
                      <figure className="mt-8 overflow-hidden rounded-2xl border-4 border-white shadow-[0_28px_60px_-30px_rgba(58,15,17,0.5)]">
                        <div className="relative aspect-[16/10]">
                          <Image
                            src={portraitTwo.src}
                            alt={portraitTwo.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 768px"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/40 via-transparent to-transparent" />
                        </div>
                        <figcaption className="bg-cream px-5 py-3 text-center text-sm italic text-ink-faint">
                          {portraitTwo.alt}
                        </figcaption>
                      </figure>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-14">
              <LotusDivider />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Photo gallery */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Darshan & Devotion"
            title="Guruji’s Photo Gallery"
            subtitle="Glimpses of Pujya Sri Gurumurthy Guruji in moments of grace and blessing."
          />
          <StaggerGroup className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {gurujiPage.gallery.map((g) => (
              <StaggerItem key={g.src}>
                <figure className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-sand/60 shadow-md">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:none)]:opacity-100" />
                  <figcaption className="absolute bottom-3 left-4 right-4 flex items-center gap-2 text-sm font-medium text-cream-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
                    <Sparkles className="h-4 w-4 text-gold-300" />
                    {g.alt}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Reverent closing quote */}
      <section className="relative overflow-hidden bg-gradient-to-br from-maroon-800 to-maroon-900 py-20 md:py-28">
        <Om className="absolute left-6 top-1/2 -translate-y-1/2 text-[12rem] text-white/5" />
        <MandalaRing
          className="absolute -right-16 -top-16 h-72 w-72 text-gold-400/15"
          spin
        />
        <MandalaRing className="absolute -bottom-24 -left-16 h-72 w-72 text-saffron-300/10" spin />
        <div className="relative mx-auto max-w-3xl px-5 text-center text-cream-100 sm:px-8">
          <Reveal>
            <Quote className="mx-auto h-10 w-10 text-gold-300" />
            <p className="mt-6 text-balance font-display text-2xl leading-relaxed text-cream-100 sm:text-3xl">
              {gurujiPage.closingQuote}
            </p>
            <LotusDivider className="mt-8" tone="cream" />
            <p className="mt-6 font-script text-2xl text-gold-300 sm:text-3xl">
              {gurujiPage.closingAuthor}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saffron-500 via-saffron-600 to-maroon-700 py-20">
        <Om className="absolute left-6 top-1/2 -translate-y-1/2 text-[12rem] text-white/10" />
        <MandalaRing className="absolute -bottom-16 -right-16 h-72 w-72 text-white/10" spin />
        <div className="relative mx-auto max-w-3xl px-5 text-center text-white sm:px-8">
          <Reveal>
            <Heart className="mx-auto h-8 w-8 fill-current text-gold-300" />
            <p className="mt-4 text-balance font-display text-3xl leading-snug sm:text-4xl">
              Walk the path Guruji walks — in service and devotion.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-white/85">
              Carry forward Baba’s teachings. Your offering becomes a meal served,
              an elder cared for, and a child’s future secured.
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
                className="group inline-flex items-center gap-2 rounded-full border border-white/60 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Become a Volunteer
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
