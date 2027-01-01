'use client';

import { useEffect, useState } from 'react';
import { Droplets, Menu, Phone, X } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '@/lib/site-data';
import BookOnlinePillButton from './BookOnlinePillButton';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`pointer-events-none sticky top-0 z-5 h-[92px] -mb-[92px] w-full px-[clamp(0.75rem,0.5rem+1.2vw,1rem)] transition-all duration-200 ${
          scrolled ? 'pt-2' : 'pt-4'
        }`}
      >
        <div
          className={`pointer-events-auto mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 tablet:gap-3 rounded-[20px] border border-[#243d4b1f] bg-white pl-[clamp(0.875rem,0.6rem+1vw,1.25rem)] pr-2.5 tablet:pr-3 py-3 transition-all duration-200 ${
            scrolled
              ? 'h-[68px] shadow-[0_8px_28px_rgba(17,24,39,0.14)]'
              : 'h-[76px] shadow-[0_2px_12px_rgba(17,24,39,0.08)]'
          }`}
        >
          <a
            href="#top"
            className="inline-flex items-center gap-[10px] shrink-0 whitespace-nowrap group"
            aria-label={`${SITE_INFO.fullName} home`}
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#1e3a4c] text-white shrink-0">
              <Droplets className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col items-start gap-[3px] leading-none">
              <span className="font-display text-[clamp(1rem,0.85rem+0.6vw,1.375rem)] font-extrabold leading-none tracking-[-0.01em] text-[#1e3a4c]">
                {SITE_INFO.brandName}
              </span>
              <span className="font-sans text-[clamp(0.625rem,0.58rem+0.15vw,0.75rem)] font-semibold leading-none tracking-[0.01em] text-[#4b5563]">
                {SITE_INFO.brandSuffix}
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="desktop-only-nav items-center gap-[clamp(0.65rem,0.2rem+0.9vw,1.5rem)] min-w-0"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[clamp(0.75rem,0.68rem+0.22vw,1rem)] font-medium leading-[1.5] text-[#1e3a4c] hover:text-[#da6828] transition-colors duration-200 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="desktop-only-nav items-center gap-4 shrink-0">
            <a
              href={SITE_INFO.phoneHref}
              className="hidden desktop:inline-flex items-center gap-[10px] text-left whitespace-nowrap group"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#d7dfd8] text-[#1e3a4c] group-hover:bg-[#fdebdf] group-hover:text-[#da6828] transition-colors shrink-0">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col items-start gap-[3px]">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase leading-[1.1] tracking-[0.07em] text-[#1e3a4c]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#da6828] shrink-0" aria-hidden="true" />
                  Emergency 24/7
                </span>
                <span className="text-[15px] font-semibold leading-none tabular-nums text-[#1e3a4c]">
                  {SITE_INFO.phoneDisplay}
                </span>
              </span>
            </a>

            <BookOnlinePillButton href="#book" label="Book Online" />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="mobile-only-nav h-10 w-10 items-center justify-center rounded-full border border-[#243d4b1f] bg-white text-[#1e3a4c] hover:bg-bone transition-colors shrink-0"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-6 flex flex-col">
          <button
            type="button"
            aria-label="Close navigation backdrop"
            className="absolute inset-0 bg-pine/45 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="relative z-6 ml-auto flex h-full w-full max-w-[320px] flex-col bg-cream p-6 border-l border-line-dark overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-5 border-b border-divider">
              <span className="font-display text-base font-bold text-ink">
                {SITE_INFO.fullName}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-divider bg-surface text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col py-4 gap-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-3 text-[15px] font-semibold text-ink hover:bg-bone transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-5 border-t border-divider space-y-3">
              <a
                href={SITE_INFO.phoneHref}
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-divider bg-surface text-sm font-semibold text-ink tabular-nums"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE_INFO.phoneDisplay}
              </a>
              <BookOnlinePillButton
                href="#book"
                label="Book Online"
                onClick={() => setMenuOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
