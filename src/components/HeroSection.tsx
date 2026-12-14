import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { HERO_SHOWCASE, STUDIO_METRICS } from '../data/atelierData';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';
import { AtelierImage } from './AtelierImage';

interface HeroSectionProps {
  onOpenMarciahVideo: () => void;
}

export function HeroSection({ onOpenMarciahVideo }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SHOWCASE.length);
    }, 1200);
    return () => window.clearInterval(interval);
  }, [paused]);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-hero-showcase]', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-hero-metric]', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-hero-metrics]',
          start: 'top 92%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentWork = HERO_SHOWCASE[activeSlide];

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="bg-gradient-to-b from-[#061511] via-[#0A201A] to-[#0C1F1A] text-[#FAF8F4] pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-[#FAF8F4]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left column: Value proposition + Actions */}
          <div className="lg:col-span-6">
            <p
              data-hero-reveal
              className="text-xs font-mono uppercase tracking-[0.18em] text-[#D4A94F] mb-5"
            >
              Ateliê Márciah Abreu · Marília, SP · Mosaico Artesanal
            </p>

            <h1
              data-hero-reveal
              className="font-serif text-[clamp(2.25rem,3.8vw,3.55rem)] font-normal leading-[1.1] tracking-tight text-[#FAF8F4] text-balance max-w-2xl"
            >
              Sua mente não descansa só porque você fechou os olhos. Ela descansa quando suas mãos encontram{' '}
              <em className="italic text-[#E4C27D]">presença</em>.
            </h1>

            <p
              data-hero-reveal
              className="mt-6 text-base lg:text-[17px] text-[#E6E2D8]/85 leading-[1.68] max-w-[56ch]"
            >
              Quando telas e aplicativos não acalmam o excesso de ruído mental, o mosaico artesanal oferece ancoragem física real. Cortar, escolher cores e encaixar cada fragmento ativa a neuroplasticidade e transforma tempo livre em obras eternas.
            </p>

            <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3.5">
              <a
                href="#quadro-mosaico"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#D4A94F] hover:bg-[#E2B963] text-[#081C17] px-6 py-3.5 rounded-md text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150"
              >
                <span>Explorar a Arte do Encaixe</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#depoimentos"
                className="text-sm font-medium text-[#FAF8F4] hover:text-[#D4A94F] py-2.5 border-b border-white/25 hover:border-[#D4A94F] transition-colors whitespace-nowrap shrink-0"
              >
                Assistir depoimentos reais
              </a>

              <button
                type="button"
                onClick={onOpenMarciahVideo}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4A94F] hover:text-[#FAF8F4] py-2.5 border-b border-[#D4A94F]/45 hover:border-[#FAF8F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Veja recado da Márciah</span>
              </button>
            </div>

            <div
              data-hero-reveal
              className="mt-10 pt-6 border-t border-[#FAF8F4]/12 max-w-xl"
            >
              <p className="font-serif italic text-base text-[#E6E2D8]/90 leading-relaxed">
                “Um mosaico não traz somente a sua técnica. Nele existe também o seu olhar e a sua história.”
              </p>
              <p className="mt-1.5 text-xs font-mono text-[#D4A94F]">
                Márciah Abreu · Professora, artesã e empreendedora
              </p>
            </div>
          </div>

          {/* Right column: Interactive rotating real-works showcase */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div
              data-hero-showcase
              className="relative w-full max-w-[470px]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="rounded-xl p-3 sm:p-4 bg-[#122D25] border border-[#D4A94F]/30 shadow-[0_28px_72px_rgba(0,0,0,0.48)]">
                <div className="relative rounded-lg overflow-hidden aspect-square bg-[#081C17]">
                  {HERO_SHOWCASE.map((item, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <div
                        key={item.id}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 transition-all duration-300 ease-out ${
                          isActive
                            ? 'opacity-100 scale-100 z-10'
                            : 'opacity-0 scale-[1.02] z-0 pointer-events-none'
                        }`}
                      >
                        <AtelierImage
                          src={item.url}
                          alt={item.alt}
                          fallbackTitle={item.caption}
                          priority={idx === 0}
                          className={`w-full h-full object-cover ${item.imageClassName ?? 'object-center'} contrast-[1.04]`}
                        />
                      </div>
                    );
                  })}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 shadow-[inset_0_0_48px_rgba(6,21,17,0.42)]"
                  />
                </div>

                {/* Work caption + dimension */}
                <div className="pt-3.5 pb-1 px-1 flex items-center justify-between gap-4 text-xs text-[#E6E2D8]/90">
                  <span className="truncate font-medium">{currentWork.caption}</span>
                  <span className="text-[#D4A94F] font-mono tabular-nums shrink-0">
                    {currentWork.dimension}
                  </span>
                </div>

                {/* Clickable showcase progress bars */}
                <div
                  role="tablist"
                  aria-label="Selecionar obra em destaque"
                  className="pt-2.5 px-1 flex items-center gap-1.5"
                >
                  {HERO_SHOWCASE.map((item, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Ver obra ${item.caption}`}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'flex-[2.2] bg-[#D4A94F]'
                            : 'flex-1 bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Studio Highlight Strip matching reference */}
        <div
          data-hero-metrics
          className="mt-14 lg:mt-16 pt-10 lg:pt-11 border-t border-[#FAF8F4]/12 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 lg:gap-x-10"
        >
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.value} data-hero-metric className="flex flex-col">
              <span className="font-serif text-[28px] sm:text-[32px] lg:text-[36px] font-normal tracking-tight text-[#FAF8F4] leading-none tabular-nums">
                {metric.value}
              </span>
              <span className="mt-3 text-xs sm:text-sm text-[#E6E2D8]/70 leading-snug">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
