import Link from "next/link";
import { FileText, Lock, Mail, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { LotusDivider, LotusMark, MandalaRing, Om } from "@/components/decor/Ornaments";
import { policy, site } from "@/lib/content";

export const metadata = {
  title: "Refunds, Terms & Privacy Policy",
  description:
    "Our commitment to transparency — donation, services, privacy, and contact policies for Sai Samsthana Trust.",
};

// One calm icon per section, in the order content is authored.
const sectionIcons = [ShieldCheck, FileText, Lock, Mail] as const;

export default function RefundPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparency & Trust"
        title={policy.title}
        subtitle={policy.lead}
        crumb="Policies"
      />

      {/* Policy sections — calm, legible reading column */}
      <section className="bg-cream py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal className="text-center">
              <Om className="mx-auto mb-4 block text-3xl text-saffron-500" />
              <p className="text-pretty font-display text-xl leading-snug text-maroon-800 sm:text-2xl">
                Sai Samsthana Trust is committed to transparency and the
                responsible stewardship of every contribution.
              </p>
              <LotusDivider className="mt-7" />
            </Reveal>

            <div className="mt-14 space-y-7">
              {policy.sections.map((s, i) => {
                const Icon = sectionIcons[i % sectionIcons.length];
                return (
                  <Reveal key={s.heading} delay={i * 0.05}>
                    <article id={s.id} className="card-soft relative overflow-hidden rounded-2xl border border-sand/60 bg-white p-7 sm:p-9">
                      <CornerFade />
                      <div className="flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron-50 text-saffron-600 ring-1 ring-saffron-200">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h2 className="font-display text-2xl leading-tight text-maroon-800">
                            {s.heading}
                          </h2>
                          <span className="mt-3 block h-px w-14 bg-gradient-to-r from-gold-500 to-transparent" />
                          <div className="mt-4 space-y-4">
                            {s.paras.map((p) => (
                              <p
                                key={p}
                                className="text-pretty leading-relaxed text-ink-soft"
                              >
                                {p}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Questions? Contact panel */}
      <section className="bg-cream-100 py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-maroon-800 to-maroon-900 p-8 text-cream-100 sm:p-10">
                <MandalaRing
                  className="absolute -right-12 -top-12 h-48 w-48 text-gold-400/20"
                  spin
                />
                <Om className="absolute -bottom-6 left-6 text-7xl text-white/5" />
                <div className="relative">
                  <LotusMark className="h-7 w-12 text-gold-400" />
                  <h2 className="mt-4 font-display text-2xl !text-white sm:text-3xl">
                    Questions about this policy?
                  </h2>
                  <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-cream-100/80">
                    We are happy to help with anything regarding donations,
                    receipts, services, or your privacy. Reach out and a member of
                    our seva team will respond.
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 px-6 py-3.5 text-sm font-semibold text-maroon-900 transition-transform hover:-translate-y-0.5"
                  >
                    <Mail className="h-4 w-4" />
                    {site.email}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-8 text-center text-sm text-ink-faint">
                Looking to contribute?{" "}
                <Link
                  href="/donate"
                  className="font-semibold text-saffron-600 transition-colors hover:text-maroon-700"
                >
                  Donate with devotion
                </Link>{" "}
                or{" "}
                <Link
                  href="/become-volunteer"
                  className="font-semibold text-saffron-600 transition-colors hover:text-maroon-700"
                >
                  become a volunteer
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

/* Subtle gold paisley fade in the top-right of each policy card. */
function CornerFade() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-saffron-100/60 to-transparent blur-xl"
    />
  );
}
