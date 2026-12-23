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
import { Om } from "@/components/decor/Ornaments";

const linkColor = (active: boolean) =>
  active ? "text-saffron-600" : "text-maroon-800 hover:text-saffron-600";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The page the mobile menu was opened on, so that going to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: keep the page and the keyboard focus still,
  // and close it on Escape or when the screen becomes wide enough for the full menu.
  useEffect(() => {
    if (!open) return;
    const button = menuButton.current;
    const wide = window.matchMedia("(width >= 64rem)");
    const onWide = () => wide.matches && setOpenOn(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenOn(null);
      if (event.key !== "Tab" || !menu.current) return;
      const items = menu.current.querySelectorAll<HTMLElement>("a, button");
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    menu.current?.querySelector("button")?.focus();
    wide.addEventListener("change", onWide);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      wide.removeEventListener("change", onWide);
      document.removeEventListener("keydown", onKeyDown);
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-maroon-800 text-cream-100/90 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2 text-[0.78rem] lg:px-12">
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
              className="flex items-center gap-2 px-4 transition-colors hover:text-gold-300"
            >
              <Mail className="h-3.5 w-3.5 text-gold-400" />
              <span>{site.email}</span>
            </a>
            <span className="flex items-center gap-2 pl-4">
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
                preload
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
                <NavDropdown key={item.label} item={item} pathname={pathname} />
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={item.href === pathname ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${linkColor(item.href === pathname)}`}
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
              ref={menuButton}
              onClick={() => setOpenOn(pathname)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-maroon-700/20 bg-white/70 text-maroon-800 backdrop-blur lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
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
            ref={menu}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-maroon-900/50 backdrop-blur-sm"
              onClick={close}
            />
            <motion.nav
              aria-label="Main"
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-cream shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="flex items-center justify-between border-b border-sand/60 px-6 py-4">
                <span className="font-display text-xl text-maroon-800">Sai Samsthana</span>
                <button
                  onClick={close}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-maroon-800 shadow"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4">
                {nav.map((item) =>
                  item.children ? (
                    <div key={item.label} className="border-b border-sand/50">
                      <button
                        onClick={() => setAboutOpen((v) => !v)}
                        aria-expanded={aboutOpen}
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
                                  onClick={close}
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
                      onClick={close}
                      className="block border-b border-sand/50 px-3 py-3.5 text-base font-semibold text-maroon-800 hover:text-saffron-600"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>

              <div className="border-t border-sand/60 px-6 py-5">
                <Link
                  href="/donate"
                  onClick={close}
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
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Opens on hover with a mouse, and on click, tap or Enter. */
function NavDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const active = item.children?.some((c) => c.href === pathname) ?? false;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        // With a mouse the menu is already open from hovering, so a click keeps it open.
        onClick={(e) =>
          setOpen((v) => !v || (e.nativeEvent as PointerEvent).pointerType === "mouse")
        }
        aria-expanded={open}
        className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${linkColor(active)}`}
      >
        {item.label}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3 transition-all duration-200 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="overflow-hidden rounded-2xl border border-sand/60 bg-white p-2 shadow-[0_24px_50px_-24px_rgba(58,15,17,0.5)]">
          {item.children?.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              onClick={() => setOpen(false)}
              aria-current={c.href === pathname ? "page" : undefined}
              className="block rounded-xl px-4 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:bg-saffron-50 hover:text-maroon-800"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
