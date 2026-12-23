import Link from "next/link";
import Image from "next/image";
import { Clock, Heart, Mail, MapPin, Phone } from "lucide-react";
import { aartiTimings, services, site } from "@/lib/content";
import { LotusMark, Om, TempleBorder } from "@/components/decor/Ornaments";

const exploreLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Pujya Sri Gurumurthy Guruji", href: "/pujya-sri-gurumurthy-guruji" },
  { label: "Developmental Plan", href: "/developmental-plan" },
  { label: "Become a Volunteer", href: "/become-volunteer" },
  { label: "Donate", href: "/donate" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 bg-maroon-900 text-cream-100/80">
      <TempleBorder patternId="temple-trim-footer" className="text-gold-500/70" />

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full ring-2 ring-gold-400/60">
                <Image
                  src="/images/baba-icon.png"
                  alt="Shirdi Sai Samsthana emblem"
                  fill
                  sizes="56px"
                  className="rounded-full object-cover"
                />
              </span>
              <div>
                <p className="font-display text-2xl text-white">Sai Samsthana</p>
                <p className="font-script text-lg text-gold-300">Shraddha &amp; Saburi</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-100/70">
              A spiritual movement rooted in the grace of Shirdi Sai Baba — devoted to
              feeding the hungry, sheltering the aged, and uplifting the underprivileged
              through selfless service since {site.established}.
            </p>
            <Link
              href="/donate"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-saffron-400 to-saffron-600 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4 fill-current" /> Offer a Donation
            </Link>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] !text-gold-300">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex items-center gap-2 text-cream-100/75 transition-colors hover:text-gold-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold-500" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Seva */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] !text-gold-300">
              Our Seva
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href="/#seva"
                    className="inline-flex items-center gap-2 text-cream-100/75 transition-colors hover:text-gold-300"
                  >
                    <LotusMark className="h-3 w-5 text-gold-500/80" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] !text-gold-300">
              <Clock className="h-4 w-4" /> Aarti Timings
            </h2>
            <ul className="mt-4 space-y-1.5 text-[0.82rem]">
              {aartiTimings.map((a) => (
                <li key={a.name} className="flex justify-between gap-4 text-cream-100/70">
                  <span>{a.name}</span>
                  <span className="font-medium text-gold-300">{a.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] !text-gold-300">
              Reach Us
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron-300" />
                <a href={`tel:${site.helplineTel}`} className="hover:text-gold-300">
                  {site.helpline}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron-300" />
                <a href={`mailto:${site.email}`} className="hover:text-gold-300">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-300" />
                <span className="text-cream-100/70">
                  Serving across Bangalore, Hassan, Chitradurga &amp; Mysore, Karnataka.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col items-center gap-4 border-t border-white/10 pt-6 text-center md:flex-row md:justify-between md:text-left">
          <p className="flex items-center gap-2 text-xs text-cream-100/60">
            <Om className="text-sm text-gold-400" /> © {site.copyright}
          </p>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/refund-policy" className="hover:text-gold-300">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/refund-policy#privacy" className="hover:text-gold-300">
              Privacy Policy
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/refund-policy#donations" className="hover:text-gold-300">
              Refunds Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
