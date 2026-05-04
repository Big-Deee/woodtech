"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { primaryNav } from "@/lib/nav";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-bone/85 backdrop-blur supports-[backdrop-filter]:bg-bone/70">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="md:hidden -ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-sand/60 transition"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link
          href="/"
          aria-label="Wood Tech home"
          className="flex items-center"
        >
          <Wordmark className="h-6 md:h-7" />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8"
        >
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide text-charcoal/80 hover:text-walnut transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/shop"
            aria-label="Search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-sand/60 transition"
          >
            <Search className="h-5 w-5" />
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-sand/60 transition"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-walnut px-1 text-[10px] font-medium text-cream">
              0
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-charcoal/40 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          role="dialog"
          aria-modal="true"
          className={`absolute inset-y-0 left-0 w-[86%] max-w-sm bg-bone shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-hairline px-5">
            <Wordmark className="h-6" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-sand/60 transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav
            aria-label="Mobile"
            className="flex flex-col px-5 py-6"
          >
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-hairline py-4 font-serif text-2xl text-charcoal"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/cart"
              onClick={() => setOpen(false)}
              className="border-b border-hairline py-4 font-serif text-2xl text-charcoal"
            >
              Cart
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="py-4 font-serif text-2xl text-charcoal"
            >
              Contact
            </Link>
          </nav>
          <div className="px-5 pb-8">
            <Link
              href="/custom"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-walnut px-6 py-3 text-sm font-medium text-cream transition hover:bg-charcoal"
            >
              Request custom work
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
