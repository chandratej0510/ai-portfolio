'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { name: 'Chapter 01', href: '#home' },
  { name: 'The Reality', href: '#reality' },
  { name: 'Approach', href: '#fde-lifecycle' },
  { name: 'Engineering Evolution', href: '#engineering-evolution' },
  { name: 'Systems', href: '#ai-systems' },
  { name: 'Work', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-espresso/92 backdrop-blur-md border-b border-ivory/12 py-3 shadow-lg shadow-black/25'
          : 'bg-espresso/75 backdrop-blur-sm border-b border-ivory/8 py-4'
      }`}
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl flex items-center justify-between gap-4">
        {/* Masthead Brand */}
        <Link href="#home" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-lg bg-walnut border border-ivory/20 flex items-center justify-center group-hover:border-terracotta transition-colors">
            <span className="font-serif italic text-lg font-semibold text-mustard">
              FDE
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-semibold text-base sm:text-lg tracking-tight text-ivory leading-tight">
              The FDE Chronicles
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-taupe font-mono">
              Chandra Teja Akkala
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="px-3 py-2 text-sm text-ivory/80 hover:text-ivory rounded-md hover:bg-ivory/8 transition-colors whitespace-nowrap"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Primary CTA */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <Link
            href="#contact"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-md bg-terracotta text-espresso hover:bg-mustard transition-colors shadow-sm"
          >
            <span>Deploy Me</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          className="xl:hidden inline-flex items-center justify-center p-2.5 rounded-md text-ivory/90 hover:text-ivory hover:bg-ivory/10 border border-ivory/15 transition-colors"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden absolute top-full left-0 w-full bg-walnut border-b border-ivory/15 shadow-2xl"
          >
            <div className="container mx-auto px-5 py-5 flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-4 py-3 text-base text-ivory/90 hover:text-ivory hover:bg-ivory/8 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 mt-2 border-t border-ivory/12">
                <Link
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-terracotta text-espresso hover:bg-mustard transition-colors"
                >
                  <span>Deploy Me</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
