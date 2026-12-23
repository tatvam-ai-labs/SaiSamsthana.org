"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { NavItem } from "@/lib/content";

/** Desktop dropdown: opens on hover, click, tap or keyboard. */
export function AboutMenu({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const hovering = useRef(false);
  const button = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (!hovering.current && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        // Under a mouse it is already open: a click must not close it.
        onClick={() => setOpen(hovering.current || !open)}
        className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
          active ? "text-saffron-600" : "text-maroon-800 hover:text-saffron-600"
        }`}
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
