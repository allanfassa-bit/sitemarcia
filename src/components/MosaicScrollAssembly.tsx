import { useLayoutEffect, useRef, useState } from 'react';
import { PHOTOS } from '../data/atelierData';
import { gsap, prefersReducedMotion, registerFadeInUp } from '../lib/gsapSetup';

interface TileConfig {
  id: number;
  row: number;
  col: number;
  startX: number;
  startY: number;
  startRotate: number;
  startScale: number;
}

const MOSAIC_TILES: TileConfig[] = [
  { id: 0, row: 0, col: 0, startX: -92, startY: -88, startRotate: -18, startScale: 0.82 },
  { id: 1, row: 0, col: 1, startX: -32, startY: -108, startRotate: 14, startScale: 0.86 },
  { id: 2, row: 0, col: 2, startX: 34, startY: -102, startRotate: -12, startScale: 0.86 },
  { id: 3, row: 0, col: 3, startX: 88, startY: -86, startRotate: 19, startScale: 0.82 },
  { id: 4, row: 1, col: 0, startX: -106, startY: -32, startRotate: 15, startScale: 0.84 },
  { id: 5, row: 1, col: 1, startX: -40, startY: -36, startRotate: -11, startScale: 0.9 },
  { id: 6, row: 1, col: 2, startX: 42, startY: -30, startRotate: 12, startScale: 0.9 },
  { id: 7, row: 1, col: 3, startX: 108, startY: -28, startRotate: -16, startScale: 0.84 },
  { id: 8, row: 2, col: 0, startX: -104, startY: 32, startRotate: -15, startScale: 0.84 },
  { id: 9, row: 2, col: 1, startX: -38, startY: 36, startRotate: 10, startScale: 0.9 },
  { id: 10, row: 2, col: 2, startX: 36, startY: 34, startRotate: -12, startScale: 0.9 },
  { id: 11, row: 2, col: 3, startX: 102, startY: 28, startRotate: 16, startScale: 0.84 },
  { id: 12, row: 3, col: 0, startX: -85, startY: 92, startRotate: 19, startScale: 0.82 },
  { id: 13, row: 3, col: 1, startX: -28, startY: 115, startRotate: -13, startScale: 0.87 },
  { id: 14, row: 3, col: 2, startX: 35, startY: 108, startRotate: 15, startScale: 0.86 },
  { id: 15, row: 3, col: 3, startX: 92, startY: 88, startRotate: -20, startScale: 0.81 },
];

const ASSEMBLY_STEPS = [
  {
    step: '01',
    title: 'Do fragmento disperso',
    description:
      'Vidrotesselas e cerâmicas começam separadas na bancada, aguardando intenção, corte e direção.',
  },
  {
    step: '02',
    title: 'Ao ritmo preciso do alicate',
    description:
      'Conforme as mãos alinham ângulos e cores, o ruído mental dá lugar ao estado de presença contínua.',
  },
  {
    step: '03',
    title: 'Ao encaixe perfeito de galeria',
    description:
      'Cada peça se fecha em uma superfície contínua, luminosa e eterna — pronta para habitar ambientes ou gerar renda.',
  },
];

export function MosaicScrollAssembly() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ringRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    if (prefersReducedMotion()) {
      setActiveStage(2);
      return;
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      registerFadeInUp(section);

      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isTablet: '(min-width: 640px) and (max-width: 1023px)',
          isPhone: '(max-width: 639px)',
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.isDesktop);
          const isTablet = Boolean(context.conditions?.isTablet);
          const factor = isDesktop ? 1 : isTablet ? 0.55 : 0.32;

          MOSAIC_TILES.forEach((tile, idx) => {
            const el = tileRefs.current[idx];
            if (!el) return;
            gsap.set(el, {
              x: tile.startX * factor,
              y: tile.startY * factor,
              rotation: tile.startRotate * (isDesktop ? 1 : 0.7),
              scale: tile.startScale,
              opacity: 0.42,
            });
          });

          if (ringRef.current) {
            gsap.set(ringRef.current, { opacity: 0 });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: isDesktop ? 'top top' : isTablet ? 'top 80%' : 'top 84%',
              end: isDesktop ? '+=1100' : isTablet ? 'center 42%' : 'center 48%',
              scrub: 1.0,
              pin: isDesktop,
              anticipatePin: 1,
              onUpdate: (self) => {
                const p = self.progress;
                setActiveStage(p < 0.35 ? 0 : p < 0.76 ? 1 : 2);
              },
            },
          });

          tl.fromTo(
            frame,
            { boxShadow: '0 0 0 rgba(0,0,0,0)', scale: 0.96 },
            {
              boxShadow: '0 30px 90px rgba(0,0,0,0.52)',
              scale: 1,
              duration: 1,
              ease: 'power2.out',
            },
            0
          );

          MOSAIC_TILES.forEach((_, idx) => {
            const el = tileRefs.current[idx];
            if (!el) return;
            const offset = (idx % 4) * 0.04 + Math.floor(idx / 4) * 0.03;
            tl.to(
              el,
              {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                opacity: 1,
                duration: 0.75,
                ease: 'power3.out',
              },
              offset
            );
          });

          if (ringRef.current) {
            tl.to(
              ringRef.current,
              { opacity: 1, duration: 0.35, ease: 'power1.inOut' },
              0.72
            );
          }
        }
      );
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="quadro-mosaico"
      aria-labelledby="quadro-mosaico-heading"
      className="relative bg-gradient-to-b from-[#05120E] via-[#092019] to-[#0C1F1A] text-[#FAF8F4] overflow-hidden border-b border-[#FAF8F4]/10"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-0 lg:min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center w-full">
          {/* Left: 16-tile Mandala Solar mosaic that assembles on scroll */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div
              ref={frameRef}
              className="relative w-full max-w-[300px] sm:max-w-[390px] lg:max-w-[450px] aspect-square p-2.5 sm:p-4 rounded-xl bg-gradient-to-br from-[#13382E] to-[#071813] border border-[#D4A94F]/30"
            >
              <div
                role="img"
                aria-label="Animação interativa em scroll da Mandala Solar em mosaico se encaixando peça por peça"
                className="relative w-full h-full grid grid-cols-4 grid-rows-4 gap-[2px] rounded-lg overflow-visible"
              >
                {MOSAIC_TILES.map((tile, idx) => (
                  <div
                    key={tile.id}
                    ref={(el) => {
                      tileRefs.current[idx] = el;
                    }}
                    className="w-full h-full rounded-[3px] will-change-transform border border-[#D4A94F]/20 shadow-lg"
                    style={{
                      backgroundImage: `url(${PHOTOS.mandalaSolar})`,
                      backgroundSize: '400% 400%',
                      backgroundPosition: `${(tile.col / 3) * 100}% ${(tile.row / 3) * 100}%`,
                    }}
                  />
                ))}

                <div
                  ref={ringRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-[#D4A94F]/45 shadow-[inset_0_0_36px_rgba(212,169,79,0.14)]"
                />
              </div>
            </div>

            <p className="mt-5 text-xs font-mono text-[#E6E2D8]/70 text-center">
              Role a página para acompanhar o encaixe das 16 tesselas da Mandala Solar
            </p>
          </div>

          {/* Right: Synchronized 3-step craft narrative */}
          <div data-fade-group className="lg:col-span-5">
            <p
              data-fade-up
              className="text-xs font-mono uppercase tracking-[0.16em] text-[#D4A94F] mb-3"
            >
              A Engenharia do Encaixe
            </p>

            <h2
              id="quadro-mosaico-heading"
              data-fade-up
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] font-normal text-[#FAF8F4] mb-8 text-balance"
            >
              Cada fragmento encontra o seu lugar exato.
            </h2>

            <div className="space-y-4">
              {ASSEMBLY_STEPS.map((item, idx) => {
                const isActive = activeStage === idx;
                return (
                  <div
                    key={item.step}
                    className={`p-5 rounded-lg border transition-all duration-300 ${
                      isActive
                        ? 'bg-[#12362C]/90 border-[#D4A94F]/60 opacity-100'
                        : 'bg-white/[0.02] border-white/10 opacity-50'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 mb-1.5">
                      <span className="text-xs font-mono font-semibold text-[#D4A94F] tabular-nums">
                        {item.step}.
                      </span>
                      <h3 className="font-serif text-xl font-normal text-[#FAF8F4]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#E6E2D8]/85 leading-relaxed pl-6">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
