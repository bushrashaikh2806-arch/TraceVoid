import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS } from '../data/content';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      Boolean,
    ) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-pink-400/15 bg-[#08060d]/82 py-3 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-lg"
        >
          <BrandMark className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-[0.14em] text-white">
              TRACE<span className="text-pink-400">VOID</span>
            </span>
            <span className="mt-0.5 font-mono text-[9px] tracking-[0.22em] text-slate-400 uppercase">
              Unknown Variables
            </span>
          </div>
        </a>

        {/* Desktop navigation — strictly section links, no duplicate Live Demo CTA */}
        <nav aria-label="Presentation sections" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-pink-300'
                    : 'text-slate-300/80 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-pink-400/25 bg-pink-400/10"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="#explore"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#explore');
            }}
            className="rounded-full border border-purple-900/80 bg-zinc-950/50 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-slate-300 uppercase transition-colors hover:border-pink-400/40 hover:text-pink-200"
          >
            Pitch Finale
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-pink-400/20 bg-zinc-950/70 text-slate-200 backdrop-blur-md transition-colors hover:border-pink-400/50 hover:text-pink-300 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            aria-label="Mobile presentation sections"
            className="overflow-hidden border-b border-pink-400/15 bg-[#08060d]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1.5 px-5 py-4 sm:px-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    activeId === link.href
                      ? 'border-pink-400/35 bg-pink-400/10 text-pink-200'
                      : 'border-purple-950/80 bg-zinc-950/40 text-slate-300 hover:border-pink-400/25 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#explore"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#explore');
                }}
                className="col-span-2 mt-1 rounded-xl border border-pink-400/20 bg-pink-500/[0.06] px-3.5 py-2.5 text-center font-mono text-xs tracking-[0.16em] text-pink-200 uppercase"
              >
                Skip to Finale
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
