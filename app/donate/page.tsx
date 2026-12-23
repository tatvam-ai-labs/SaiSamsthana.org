import {
  ArrowRight,
  Check,
  Heart,
  HeartHandshake,
  Mail,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Counter } from "@/components/ui/Counter";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import {
  LotusDivider,
  LotusMark,
  MandalaRing,
  Om,
} from "@/components/decor/Ornaments";
import { donate, faqs, site, stats } from "@/lib/content";

export const metadata = {
  title: "Donate",
  description:
    "Your generosity becomes a meal served, an elder cared for, a cow nurtured, and a child's future secured. Donate to Sai Samsthana — eligible for 80G tax exemption.",
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow={donate.eyebrow}
        title={donate.title}
        subtitle={donate.lead}
        crumb="Donate"
      />

      {/* Impact stats — maroon band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-maroon-800 to-maroon-900 py-16">
        <MandalaRing className="absolute -right-20 -top-16 h-72 w-72 text-gold-400/20" spin />
        <MandalaRing className="absolute -bottom-24 -left-16 h-72 w-72 text-saffron-300/15" spin />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <LotusMark className="mx-auto h-7 w-12 text-gold-400" />
            <p className="mt-4 text-balance font-display text-2xl leading-snug !text-white sm:text-3xl">
              Every offering carries Baba&rsquo;s grace into the lives of thousands.
            </p>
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

      {/* Where your donation goes — cause cards */}
      <section className="relative overflow-hidden bg-cream py-20 md:py-28">
        <Om className="pointer-events-none absolute -left-6 top-24 text-[12rem] text-saffron-300/10" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Choose your seva"
            title="Where Your Donation Goes"
            subtitle="Pick a cause close to your heart. Every contribution flows directly into daily service at the lotus feet of Shirdi Sai Baba."
          />

          <StaggerGroup className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {donate.causes.map((cause) => (
              <StaggerItem key={cause.title} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-sand/70 bg-white p-7 shadow-[0_24px_50px_-36px_rgba(58,15,17,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:border-saffron-300 hover:shadow-[0_30px_60px_-30px_rgba(106,29,32,0.5)]">
                  <span className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-saffron-100 to-transparent opacity-70 transition-transform duration-500 group-hover:scale-125" />
                  <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-maroon-700 text-white shadow-[0_12px_24px_-12px_rgba(106,29,32,0.7)]">
                    <Heart className="h-5 w-5 fill-current" />
                  </span>

                  <p className="relative mt-6 font-display text-4xl font-semibold leading-none text-gradient-saffron">
                    {cause.amount}
                  </p>
                  <p className="relative mt-1.5 text-sm font-semibold uppercase tracking-wide text-saffron-700">
                    {cause.unit}
                  </p>

                  <h3 className="relative mt-4 font-display text-xl text-maroon-800">
                    {cause.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-ink-soft">
                    {cause.desc}
                  </p>

                  <a
                    href={`tel:${site.helplineTel}`}
                    className="relative mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-saffron-500 to-maroon-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-14px_rgba(106,29,32,0.8)] transition-transform hover:-translate-y-0.5"
                  >
                    <HeartHandshake className="h-4 w-4" /> Donate
                  </a>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.1} className="mt-10 text-center">
            <p className="text-pretty text-sm text-ink-faint">
              Wish to give a different amount?{" "}
              <a
                href={`tel:${site.helplineTel}`}
                className="font-semibold text-saffron-600 transition-colors hover:text-maroon-700"
              >
                Call our seva helpline
              </a>{" "}
              and our team will guide you with devotion.
            </p>
          </Reveal>
        </div>
      </section>

      {/* How to give */}
      <section className="bg-cream-100 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Simple & secure"
              title="How to Give"
              align="left"
              subtitle="Offer your contribution through any method most convenient to you. Each one is received with the same gratitude."
            />
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="flex flex-wrap gap-3">
                {donate.methods.map((method) => (
                  <span
                    key={method}
                    className="inline-flex items-center gap-2 rounded-full border border-saffron-200 bg-white px-5 py-3 text-sm font-semibold text-maroon-800 shadow-sm transition-colors hover:border-saffron-400 hover:bg-saffron-50"
                  >
                    <Sparkles className="h-4 w-4 text-saffron-500" />
                    {method}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-7 rounded-2xl border-l-4 border-temple-green bg-white p-6">
                <p className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                  <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-temple-green" />
                  {donate.inKind}
                </p>
              </div>
            </Reveal>

            {/* 80G tax note — highlighted ShieldCheck card */}
            <Reveal delay={0.18}>
              <div className="relative mt-7 overflow-hidden rounded-3xl bg-gradient-to-br from-maroon-800 to-maroon-900 p-7 text-cream-100">
                <MandalaRing className="absolute -right-10 -top-10 h-40 w-40 text-gold-400/20" spin />
                <div className="relative flex items-start gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 text-maroon-900 shadow-[0_12px_24px_-12px_rgba(169,132,42,0.9)]">
                    <ShieldCheck className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl !text-white">
                      80G Tax Exemption
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream-100/85">
                      {donate.taxNote}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Good to know"
              title="Donation Questions"
              align="left"
              subtitle="Everything devotees commonly ask before offering their seva. We believe in complete transparency with every contribution."
            />
            <Reveal delay={0.1}>
              <ul className="mt-7 space-y-3 text-sm text-ink-soft">
                {[
                  "Receipts issued for every donation",
                  "100% directed to seva activities",
                  "Cash, cheque, online & in-kind welcome",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-saffron-100 text-saffron-600">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <FaqAccordion items={faqs.slice(0, 3)} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reassuring help / contact panel + warm devotional close */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saffron-500 via-saffron-600 to-maroon-700 py-20 md:py-24">
        <Om className="absolute left-6 top-1/2 -translate-y-1/2 text-[12rem] text-white/10" />
        <MandalaRing className="absolute -bottom-16 -right-16 h-72 w-72 text-white/10" spin />
        <div className="relative mx-auto max-w-3xl px-5 text-center text-white sm:px-8">
          <Reveal>
            <Quote className="mx-auto h-8 w-8 text-gold-300" />
            <p className="mt-4 text-balance font-display text-3xl leading-snug sm:text-4xl">
              When service is done with love, Sai Baba Himself accepts it.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-white/85">
              Our seva family is here to help you give with ease. Reach out and we
              will guide you through every step with warmth and devotion.
            </p>
            <LotusDivider className="mt-7" tone="cream" />

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={`tel:${site.helplineTel}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-maroon-800 transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4 text-saffron-600" /> {site.helpline}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/60 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Mail className="h-4 w-4" /> {site.email}
              </a>
            </div>

            <p className="mt-10 font-script text-2xl text-gold-300 sm:text-3xl">
              Jai Sai Ram
            </p>
            <p className="mt-2 inline-flex items-center justify-center gap-2 text-sm text-white/80">
              <ArrowRight className="h-4 w-4" />
              Daana is the highest dharma — thank you for serving with us.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
