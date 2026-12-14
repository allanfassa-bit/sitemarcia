import { useLayoutEffect, useRef } from 'react';
import { SCIENCE_PILLARS } from '../data/atelierData';
import { gsap, prefersReducedMotion, registerFadeInUp } from '../lib/gsapSetup';

export function ScienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (sectionRef.current) {
        registerFadeInUp(sectionRef.current);
      }

      gsap.from('[data-science-reveal]', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-science-content]',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ciencia"
      className="bg-[#FAF8F4] text-[#122620] border-b border-[#122620]/10 overflow-hidden"
    >
      {/* Full-width Warm Cream Editorial Quote Band (no pasted image/caption) */}
      <div className="w-full bg-[#F3EDE0] border-b border-[#122620]/10 py-14 sm:py-16 lg:py-20">
        <div
          data-fade-group
          className="max-w-5xl mx-auto px-5 lg:px-8 text-center"
        >
          <p
            data-fade-up
            className="text-xs font-mono uppercase tracking-[0.18em] text-[#B85D3B] mb-5"
          >
            Presença &amp; Expressão · Ateliê Márciah Abreu
          </p>
          <blockquote
            data-fade-up
            className="font-serif italic text-2xl sm:text-3xl lg:text-[2.15rem] font-normal leading-[1.36] text-[#122620] text-balance"
          >
            “O mosaico transmite o que você está sentindo — alguns dias pedem cores fortes, outros pedem silêncio e tons suaves. A arte acompanha o seu estado de espírito e, por isso, cada peça é única.”
          </blockquote>
        </div>
      </div>

      {/* Neuroscience & 4 Pillars */}
      <div
        data-science-content
        className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-6">
            <p
              data-science-reveal
              className="text-xs font-mono uppercase tracking-[0.16em] text-[#B85D3B] mb-3"
            >
              A Ciência da Presença Manual
            </p>
            <h2
              data-science-reveal
              className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-[#122620] text-balance"
            >
              Enquanto as mãos cortam e encaixam, o excesso de ruído da mente silencia.
            </h2>
          </div>

          <blockquote
            data-science-reveal
            className="lg:col-span-6 p-6 lg:p-7 rounded-lg bg-[#F3EDE0] border border-[#122620]/10 text-[#122620]"
          >
            <p className="font-serif text-lg lg:text-xl leading-relaxed">
              “A prática manual ativa a <strong>neuroplasticidade</strong>, estimula a{' '}
              <strong>concentração</strong>, melhora a <strong>coordenação motora</strong> e reduz sintomas de{' '}
              <strong>estresse, ansiedade e depressão</strong>.”
            </p>
            <footer className="mt-3 text-xs font-mono text-[#122620]/60">
              Terapia tátil ativa · Longe das telas digitais
            </footer>
          </blockquote>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {SCIENCE_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              data-science-reveal
              className="pt-5 border-t border-[#122620]/15 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#B85D3B]">
                  <span className="tabular-nums">{pillar.index}</span>
                  <span className="text-[#122620]/55">{pillar.mechanism}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-xl font-normal text-[#122620]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#122620]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
