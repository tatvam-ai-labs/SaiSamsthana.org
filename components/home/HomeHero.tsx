import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck, Utensils } from "lucide-react";
import { home } from "@/lib/content";
import { MandalaRing, Om, TempleBorder } from "@/components/decor/Ornaments";

// CSS-driven entrance (see globals.css .animate-rise) so the hero paints and
// animates immediately on first render — no dependency on JS hydration timing.
const delay = (s: number) => ({ animationDelay: `${s}s` });

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-aura pb-20 pt-32 md:pb-24 md:pt-44">
      <MandalaRing
        className="absolute -left-28 top-24 h-[28rem] w-[28rem] text-saffron-300/30"
        spin
      />
      <Om className="absolute left-1/2 top-10 -z-10 -translate-x-1/2 text-[14rem] text-maroon-700/[0.04] md:text-[20rem]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:px-12">
        {/* Text */}
        <div>
          <p
            className="animate-rise inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-white/60 px-4 py-1.5 font-script text-xl text-temple-green backdrop-blur"
            style={delay(0)}
          >
            <Om className="text-lg text-saffron-600" /> {home.heroEyebrow}
          </p>

          <h1
            className="animate-rise mt-5 text-balance text-4xl font-semibold leading-[1.08] text-maroon-800 sm:text-5xl lg:text-[3.6rem]"
            style={delay(0.1)}
          >
            World’s Biggest{" "}
            <span className="text-gradient-saffron">“7&nbsp;Feet” Marble Idol</span> of Shri
            Shirdi Sai Baba
          </h1>

          <p
            className="animate-rise mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg"
            style={delay(0.2)}
          >
            {home.intro[0]}
          </p>
          <p
            className="animate-rise mt-3 max-w-xl text-pretty text-base leading-relaxed text-ink-soft"
            style={delay(0.28)}
          >
            {home.intro[1]}
          </p>

          <div
            className="animate-rise mt-8 flex flex-wrap items-center gap-4"
            style={delay(0.38)}
          >
            <Link
              href="/donate"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-saffron-500 to-maroon-700 px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_36px_-14px_rgba(106,29,32,0.8)] transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4 fill-current" /> Donate with Devotion
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/#seva"
              className="inline-flex items-center gap-2 rounded-full border border-maroon-700/25 bg-white/60 px-7 py-4 text-sm font-semibold text-maroon-800 backdrop-blur transition-colors hover:border-maroon-700/50 hover:bg-white"
            >
              Explore Our Seva
            </Link>
          </div>

          <div
            className="animate-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-soft"
            style={delay(0.48)}
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-temple-green" /> 80G Tax Exempted
            </span>
            <span className="inline-flex items-center gap-2">
              <Utensils className="h-4 w-4 text-saffron-600" /> 1,000+ meals every day
            </span>
          </div>
        </div>

        {/* Idol image */}
        <div
          className="animate-rise-scale relative mx-auto w-full max-w-md"
          style={delay(0.2)}
        >
          <div className="ring-dotted-gold absolute -inset-4 -z-10 rounded-[2.5rem] opacity-40" />
          <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-br from-saffron-200/60 via-transparent to-gold-300/40 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2.2rem] border-4 border-white shadow-[0_40px_80px_-30px_rgba(58,15,17,0.6)]">
            <Image
              src="/images/hero-idol.jpg"
              alt="The 7-feet white marble idol of Shri Shirdi Sai Baba, adorned with garlands"
              width={683}
              height={1024}
              preload
              className="h-auto w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-maroon-900/40 to-transparent" />
          </div>

          {/* floating badge */}
          <div className="animate-float absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl border border-sand/60 bg-white/95 px-4 py-3 shadow-xl backdrop-blur">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-saffron-50 text-saffron-600">
              <Utensils className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-xl text-maroon-800">8,200+</p>
              <p className="text-[0.7rem] uppercase tracking-wide text-ink-soft">
                lives fed monthly
              </p>
            </div>
          </div>

          {/* floating om coin */}
          <div
            className="animate-float absolute -right-3 top-8 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-2xl text-maroon-900 shadow-lg"
            style={{ animationDelay: "1.2s" }}
          >
            <Om />
          </div>
        </div>
      </div>

      <TempleBorder patternId="temple-trim-hero" className="absolute inset-x-0 bottom-0 text-gold-500/60" />
    </section>
  );
}
