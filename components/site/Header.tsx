"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Heart,
  Mail,
  Menu,
  Phone,
  UserRound,
  X,
} from "lucide-react";
import { nav, site, type NavItem } from "@/lib/content";
import { AboutMenu } from "@/components/site/AboutMenu";
import { Om } from "@/components/decor/Ornaments";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the page changes, including with Back.
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  // While the mobile menu is open: lock scrolling, keep focus inside, and close
  // on Escape or when the window grows to the desktop layout, which hides it.
  useEffect(() => {
    if (!open) return;
    const opener = openerRef.current;
    const desktop = window.matchMedia("(width >= 64rem)");
    const onResize = () => desktop.matches && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const items = drawerRef.current?.querySelectorAll<HTMLElement>("a, button");
      if (!items?.length) return;
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    };
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    desktop.addEventListener("change", onResize);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  // Links to a section of the home page (/#faq) are never "the current page".
  const isActive = (item: NavItem) =>
    item.href === pathname || !!item.children?.some((c) => c.href === pathname);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-maroon-800 text-cream-100/90 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between whitespace-nowrap px-8 py-2 text-[0.78rem] lg:px-12">
          <p className="flex items-center gap-2 font-script text-base text-gold-300">
            <Om className="text-base" /> Jai Sai Ram — Shraddha &amp; Saburi
          </p>
          <div className="flex items-center divide-x divide-white/15">
            <a
              href={`tel:${site.helplineTel}`}
              className="flex items-center gap-2 px-4 transition-colors hover:text-gold-300"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" />
              <span>{site.helpline}</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 px-4 max-lg:border-r-0 max-lg:pr-0 transition-colors hover:text-gold-300"
            >
              <Mail className="h-3.5 w-3.5 text-gold-400" />
              <span>{site.email}</span>
            </a>
            <span className="hidden items-center gap-2 pl-4 lg:flex">
              <UserRound className="h-3.5 w-3.5 text-gold-400" />
              <span className="text-cream-100/70">Managing Trustee:&nbsp;</span>
              <span>{site.trustee}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-cream/95 shadow-[0_10px_30px_-18px_rgba(58,15,17,0.5)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-12">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full ring-2 ring-gold-400/70 ring-offset-2 ring-offset-cream transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
              <Image
                src="/images/baba-icon.png"
                alt="Shirdi Sai Samsthana emblem"
                fill
                sizes="56px"
                className="rounded-full object-cover"
                loading="eager"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-semibold text-maroon-800 sm:text-2xl">
                Sai Samsthana
              </span>
              <span className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-saffron-600 sm:text-[0.66rem]">
                Shirdi Sai • Est. 2001
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) =>
              item.children ? (
                <AboutMenu key={item.label} item={item} active={isActive(item)} />
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive(item)
                      ? "text-saffron-600"
                      : "text-maroon-800 hover:text-saffron-600"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/donate"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-br from-saffron-500 to-maroon-700 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_-14px_rgba(106,29,32,0.8)] transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
            >
              <Heart className="h-4 w-4 fill-current" />
              Donate
            </Link>

            <button
              ref={openerRef}
              type="button"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-maroon-700/20 bg-white/70 text-maroon-800 backdrop-blur lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-maroon-900/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              // Any link closes it, also one to the page already open.
              onClick={(e) => {
                if ((e.target as Element).closest("a")) setOpen(false);
              }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-cream shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="flex items-center justify-between border-b border-sand/60 px-6 py-4">
                <span className="font-display text-xl text-maroon-800">Sai Samsthana</span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-maroon-800 shadow"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Main" className="flex-1 overflow-y-auto px-4 py-4">
                {nav.map((item) =>
                  item.children ? (
                    <div key={item.label} className="border-b border-sand/50">
                      <button
                        type="button"
                        aria-expanded={aboutOpen}
                        onClick={() => setAboutOpen((v) => !v)}
                        className="flex w-full items-center justify-between px-3 py-3.5 text-left text-base font-semibold text-maroon-800"
                      >
                        {item.label}
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            aboutOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {aboutOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-2 pl-4">
                              {item.children.map((c) => (
                                <Link
                                  key={c.href}
                                  href={c.href}
                                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-soft hover:text-saffron-600"
                                >
                                  {c.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block border-b border-sand/50 px-3 py-3.5 text-base font-semibold text-maroon-800 hover:text-saffron-600"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </nav>

              <div className="border-t border-sand/60 px-6 py-5">
                <Link
                  href="/donate"
                  className="mb-4 flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-saffron-500 to-maroon-700 px-5 py-3 text-sm font-semibold text-white"
                >
                  <Heart className="h-4 w-4 fill-current" /> Donate Now
                </Link>
                <a
                  href={`tel:${site.helplineTel}`}
                  className="flex items-center gap-2 py-1 text-sm text-ink-soft"
                >
                  <Phone className="h-4 w-4 text-saffron-600" /> {site.helpline}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 py-1 text-sm text-ink-soft"
                >
                  <Mail className="h-4 w-4 text-saffron-600" /> {site.email}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
