import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { InterestId, PHOTOS } from '../data/atelierData';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/gsapSetup';
import { AtelierImage } from './AtelierImage';

const NAV_LINKS = [
  { href: '#quadro-mosaico', label: 'Encaixe' },
  { href: '#ciencia', label: 'Benefícios' },
  { href: '#sobre', label: 'Método' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#galeria', label: 'Obras' },
];

interface HeaderProps {
  onReserveClick: (interest: InterestId) => void;
}

export function Header({ onReserveClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        }
      );
    });

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  const handleReserve = () => {
    setMobileOpen(false);
    onReserveClick('formacao-profissional');
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#081C17]/94 backdrop-blur-md border-b border-[#FAF8F4]/10">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Authentic circular mosaic mark + single-line wordmark */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-3.5 whitespace-nowrap shrink-0 group"
        >
          <span className="w-10 h-10 lg:w-11 lg:h-11 rounded-full overflow-hidden ring-1 ring-[#FAF8F4]/35 shadow-sm shrink-0">
            <AtelierImage
              src={PHOTOS.logo}
              alt="Logo Márciah Abreu Mosaicos"
              priority
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-serif text-xl lg:text-[22px] font-medium tracking-tight text-[#FAF8F4] group-hover:text-[#D4A94F] transition-colors">
            Márciah Abreu
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#E6E2D8]/80"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#FAF8F4] border-b border-transparent hover:border-[#D4A94F] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleReserve}
            className="hidden sm:inline-flex items-center justify-center bg-[#D4A94F] hover:bg-[#E2B963] text-[#081C17] px-5 py-2.5 rounded-md text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
          >
            Reservar Vaga
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#FAF8F4]/15 text-[#FAF8F4] hover:bg-[#132B24] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-driven brass progress hairline */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-[2px] w-full bg-[#D4A94F] origin-left scale-x-0"
      />

      {/* Compact mobile navigation panel */}
      {mobileOpen && (
        <div className="md:hidden bg-[#081C17] border-t border-[#FAF8F4]/10 px-5 py-4 max-h-[calc(100dvh-64px)] overflow-y-auto">
          <nav aria-label="Menu móvel" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-[#E6E2D8] hover:text-[#D4A94F] border-b border-[#FAF8F4]/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleReserve}
              className="mt-4 w-full bg-[#D4A94F] hover:bg-[#E2B963] text-[#081C17] px-4 py-3 rounded-md text-sm font-semibold transition-colors"
            >
              Reservar Vaga
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
