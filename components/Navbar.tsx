"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { PortfolioData } from "@/content/data";

interface NavbarProps {
  nav: PortfolioData["nav"];
}

export function Navbar({ nav }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#hero");

  useEffect(() => {
    const ids = nav.items.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [nav.items]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800 bg-[#0D0D0D]/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded bg-[#E10600] px-4 py-2 text-sm font-semibold text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group inline-flex items-center gap-2.5 text-white"
          aria-label={`${nav.brand} — A. J. Rakshith Kumar, back to top`}
        >
          <span
            aria-hidden="true"
            className="inline-block h-5 w-1.5 bg-[#E10600] transition-transform duration-200 group-hover:scale-y-110"
          />
          <span className="font-display text-2xl leading-none tracking-wider">
            {nav.brand}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {nav.items.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-[#1A1A1A] text-white"
                    : "text-neutral-300 hover:bg-neutral-900 hover:text-white"
                }`}
              >
                <span className="font-mono text-xs text-[#FF524C]">
                  {item.number}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-[#141414] px-3 py-1 text-xs font-medium text-neutral-200">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#E10600]"
            />
            {nav.availabilityLabel}
          </span>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded border border-neutral-800 bg-[#141414] p-2 text-neutral-200 transition-colors hover:border-neutral-600 hover:text-white md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-neutral-800 bg-[#0D0D0D] px-4 py-4 md:hidden"
        >
          <ul className="space-y-1">
            {nav.items.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#1A1A1A] text-white"
                        : "text-neutral-300 hover:bg-neutral-900 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#FF524C]">
                        {item.number}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#E10600]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
