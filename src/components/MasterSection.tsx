import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import {
  MASTER_CURRICULUM_HIGHLIGHTS,
  PHOTOS,
  TECHNIQUE_MODULES,
  buildWhatsAppUrl,
} from '../data/atelierData';
import { gsap, prefersReducedMotion, registerFadeInUp } from '../lib/gsapSetup';
import { AtelierImage } from './AtelierImage';

export function MasterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openModuleId, setOpenModuleId] = useState<string>(TECHNIQUE_MODULES[0].id);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (sectionRef.current) {
        registerFadeInUp(sectionRef.current);
      }

      gsap.from('[data-master-portrait]', {
        opacity: 0,
        scale: 1.03,
        duration: 1.0,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-master-portrait]',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('[data-master-reveal]', {
        y: 24,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-master-bio]',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const turmasHref = buildWhatsAppUrl(
    'Olá, Márciah! Gostaria de saber sobre as suas próximas turmas e o método de ensino.'
  );

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="bg-[#F4F0E7] text-[#122620] border-b border-[#122620]/10 overflow-hidden"
    >
      {/* Editorial Spread: Seamless Feathered Portrait of Márciah Abreu + Story Beside Her */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Seamless Soft-Gradient Portrait (no pasted card border) */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <div
              data-master-portrait
              className="relative w-full max-w-[460px] lg:max-w-none aspect-[4/5] overflow-hidden select-none"
            >
              <AtelierImage
                src={PHOTOS.marciahPortrait}
                alt="Márciah Abreu sorrindo ao lado de um espelho com moldura artesanal em mosaico"
                fallbackTitle="Márciah Abreu · Ateliê de Mosaicos"
                className="w-full h-full object-cover object-[46%_14%] saturate-[0.98]"
              />

              {/* Subtle warm cream harmony veil so the studio wall merges naturally with #F4F0E7 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#F4F0E7]/12 mix-blend-multiply"
              />

              {/* Multi-directional soft gradient fades so the photo dissolves professionally into the page */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-28 bg-gradient-to-l from-[#F4F0E7] via-[#F4F0E7]/65 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-20 bg-gradient-to-r from-[#F4F0E7] via-[#F4F0E7]/50 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#F4F0E7] via-[#F4F0E7]/55 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F4F0E7] via-[#F4F0E7]/75 to-transparent"
              />
            </div>
          </div>

          {/* Right Side: Márciah's Bio & "Comigo você vai aprender" */}
          <div data-master-bio className="lg:col-span-7 lg:pl-4">
            <p
              data-master-reveal
              className="text-xs font-mono uppercase tracking-[0.16em] text-[#B85D3B] mb-3"
            >
              Sobre Márciah Abreu · Professora &amp; Fundadora
            </p>

            <h2
              data-master-reveal
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.14] text-[#122620] text-balance"
            >
              Comigo você vai aprender do primeiro corte à peça pronta — sem pressa e com presença.
            </h2>

            <div
              data-master-reveal
              className="mt-6 space-y-4 text-base text-[#122620]/82 leading-[1.72] max-w-[60ch]"
            >
              <p>
                “Desde 2005, busco me profissionalizar em trabalhos manuais, mas foi em 2011 que passei a dedicar minha vida ao mosaico como uma forma não apenas de ensinar técnica, mas de oferecer um espaço de respiro emocional, silêncio e reconexão interior.”
              </p>
              <p>
                Em seu ateliê em Marília/SP, Márciah já guiou mais de mil alunas e alunos — desde pessoas que chegaram sem nenhuma experiência com ferramentas até artesãs que hoje criam e comercializam peças exclusivas para todo o país.
              </p>
            </div>

            {/* Clean inline "Comigo você vai aprender" checklist */}
            <div
              data-master-reveal
              className="mt-8 pt-7 border-t border-[#122620]/12"
            >
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#122620]/60 mb-4">
                O que dominamos juntas no ateliê
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-[#122620]/85">
                {MASTER_CURRICULUM_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#B85D3B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              data-master-reveal
              className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#122620]/12"
            >
              <p className="font-serif italic text-base text-[#122620]/80">
                “Acima de tudo, você descobre que criar com as mãos devolve foco e equilíbrio.”
              </p>
              <a
                href={turmasHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#122620] hover:text-[#B85D3B] whitespace-nowrap shrink-0 border-b border-[#122620]/30 hover:border-[#B85D3B] pb-0.5 transition-colors"
              >
                <span>Consultar turmas abertas</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Method Structure: 4 Interactive Modules */}
      <div className="border-t border-[#122620]/10 bg-[#FAF8F4]/70 py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div data-fade-group className="lg:col-span-4">
            <p
              data-fade-up
              className="text-xs font-mono uppercase tracking-[0.16em] text-[#B85D3B] mb-3"
            >
              Estrutura do Ensino &amp; Método
            </p>
            <h3
              data-fade-up
              className="font-serif text-2xl sm:text-3xl font-normal leading-snug text-[#122620] text-balance"
            >
              Da primeira pastilha cortada ao acabamento digno de galeria.
            </h3>
            <p
              data-fade-up
              className="mt-3 text-sm text-[#122620]/75 leading-relaxed"
            >
              Você não precisa saber desenhar ou ter experiência prévia. Clique em cada etapa ao lado para ver como o método conduz do alicate à finalização.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#122620]/15 divide-y divide-[#122620]/15">
            {TECHNIQUE_MODULES.map((mod) => {
              const isOpen = openModuleId === mod.id;
              return (
                <div key={mod.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenModuleId(isOpen ? '' : mod.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="text-xs font-mono font-medium text-[#B85D3B] tabular-nums shrink-0">
                        {mod.index}
                      </span>
                      <div>
                        <h4 className="font-serif text-xl sm:text-2xl font-normal text-[#122620] group-hover:text-[#B85D3B] transition-colors">
                          {mod.title}
                        </h4>
                        <p className="mt-1 text-sm text-[#122620]/70">
                          {mod.summary}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#122620]/60 shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#B85D3B]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-4 pl-8 pr-2 space-y-4">
                      <p className="text-sm text-[#122620]/85 leading-relaxed">
                        {mod.details}
                      </p>
                      <ul className="space-y-2">
                        {mod.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#122620]/80"
                          >
                            <Check
                              className="w-4 h-4 text-[#1F5E4D] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
