import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_PIECES,
  GalleryCategory,
  GalleryPiece,
  buildWhatsAppUrl,
} from '../data/atelierData';
import {
  gsap,
  prefersReducedMotion,
  registerFadeInUp,
  ScrollTrigger,
} from '../lib/gsapSetup';
import { AtelierImage } from './AtelierImage';

const FILTER_OPTIONS: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todas as Obras' },
  { id: 'acervo', label: 'Acervo Márciah Abreu' },
  { id: 'alunos', label: 'Obras de Alunos' },
];

interface GallerySectionProps {
  onRequestWorkInquiry: (workTitle: string) => void;
}

export function GallerySection({ onRequestWorkInquiry }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryCategory>('todos');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const visiblePieces: GalleryPiece[] =
    filter === 'todos'
      ? GALLERY_PIECES
      : GALLERY_PIECES.filter((piece) => piece.category === filter);

  const activePiece: GalleryPiece | null =
    activeIndex !== null ? visiblePieces[activeIndex] ?? null : null;

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (sectionRef.current) {
        registerFadeInUp(sectionRef.current);
      }

      gsap.from('[data-gallery-card]', {
        y: 28,
        opacity: 0,
        duration: 0.68,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-gallery-grid]',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePieces.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePieces.length) % visiblePieces.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visiblePieces.length]);

  const handleFilterChange = (nextFilter: GalleryCategory) => {
    setFilter(nextFilter);
    setActiveIndex(null);
  };

  const handleInquireFromLightbox = (piece: GalleryPiece) => {
    setActiveIndex(null);
    onRequestWorkInquiry(piece.title);
  };

  return (
    <section
      ref={sectionRef}
      id="galeria"
      className="py-20 lg:py-28 bg-[#FAF8F4] text-[#122620] border-b border-[#122620]/10"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div
          data-fade-group
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p
              data-fade-up
              className="text-xs font-mono uppercase tracking-[0.16em] text-[#B85D3B] mb-3"
            >
              Galeria Completa · Acervo &amp; Turmas
            </p>
            <h2
              data-fade-up
              className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-[#122620] text-balance"
            >
              Obras autorais sob encomenda e peças feitas por alunos que começaram do zero.
            </h2>
          </div>

          <div
            data-fade-up
            role="group"
            aria-label="Filtrar obras da galeria"
            className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#EFECE4] border border-[#122620]/12 rounded-md w-full sm:w-auto self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleFilterChange(opt.id)}
                  aria-pressed={isSelected}
                  className={`flex-1 sm:flex-initial text-center px-3 sm:px-3.5 py-2.5 sm:py-2 text-xs font-medium rounded whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#122620] text-[#FAF8F4]'
                      : 'text-[#122620]/75 hover:text-[#122620]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 3-column symmetrical gallery grid (9 pieces total = 3 full rows) */}
        <div
          data-gallery-grid
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {visiblePieces.map((piece, idx) => (
            <article
              key={piece.id}
              data-gallery-card
              className="group bg-white border border-[#122620]/12 rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#122620]/30"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ampliar obra: ${piece.title}`}
                  className="relative w-full aspect-[4/5] bg-[#EAE5DC] overflow-hidden block text-left cursor-pointer"
                >
                  <AtelierImage
                    src={piece.imageUrl}
                    alt={piece.title}
                    fallbackTitle={piece.title}
                    className={`w-full h-full object-cover ${piece.imageClassName ?? 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                  <span className="absolute bottom-3 right-3 w-9 h-9 rounded-md bg-[#122620]/85 text-[#FAF8F4] flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <div className="p-6">
                  {/* Unboxed metadata with typographic separators */}
                  <div className="flex items-center gap-2 text-xs font-mono text-[#B85D3B]">
                    <span>{piece.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#122620]/60 tabular-nums">
                      {piece.dimensions}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-medium text-[#122620] leading-snug">
                    {piece.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#122620]/75 leading-relaxed">
                    {piece.description}
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 border-t border-[#122620]/10 flex items-center justify-between gap-3 text-xs">
                <span className="text-[#122620]/65 truncate">
                  {piece.author} · {piece.origin}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="font-semibold text-[#122620] hover:text-[#B85D3B] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Ver detalhes
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePiece && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#071410]/92 backdrop-blur-xs flex items-center justify-center p-4 lg:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#FAF8F4] text-[#122620] rounded-lg overflow-y-auto lg:overflow-hidden border border-[#FAF8F4]/20 grid grid-cols-1 lg:grid-cols-12 max-h-[92dvh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lg:col-span-7 bg-[#0C1F1A] flex items-center justify-center h-[38vh] sm:h-[48vh] lg:h-auto lg:max-h-[85vh] overflow-hidden shrink-0">
              <AtelierImage
                src={activePiece.imageUrl}
                alt={activePiece.title}
                fallbackTitle={activePiece.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="lg:col-span-5 p-5 sm:p-6 lg:p-8 flex flex-col justify-between lg:overflow-y-auto">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#122620]/10">
                  <span className="font-mono text-xs text-[#B85D3B] tabular-nums">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(visiblePieces.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Fechar visualização"
                    className="w-10 h-10 rounded-md border border-[#122620]/15 flex items-center justify-center text-[#122620] hover:bg-[#F1EDE4] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-5 text-xs font-mono text-[#122620]/65">
                  {activePiece.categoryLabel} · {activePiece.origin}
                </p>

                <h3
                  id="lightbox-title"
                  className="mt-2 font-serif text-2xl font-medium text-[#122620] leading-snug"
                >
                  {activePiece.title}
                </h3>

                <p className="mt-4 text-sm text-[#122620]/80 leading-relaxed">
                  {activePiece.description}
                </p>

                <dl className="mt-6 pt-5 border-t border-[#122620]/10 space-y-3 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#122620]/60">Autoria</dt>
                    <dd className="font-medium text-[#122620] text-right">
                      {activePiece.author}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#122620]/60">Dimensões</dt>
                    <dd className="font-medium text-[#122620] text-right tabular-nums">
                      {activePiece.dimensions}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#122620]/60">Materiais</dt>
                    <dd className="font-medium text-[#122620] text-right">
                      {activePiece.material}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-5 border-t border-[#122620]/10 space-y-3">
                <button
                  type="button"
                  onClick={() => handleInquireFromLightbox(activePiece)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#122620] hover:bg-[#1E3B32] text-[#FAF8F4] px-5 py-3 rounded-md text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>Pedir orçamento ou aula desta técnica</span>
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Olá, Márciah! Vi a obra "${activePiece.whatsappContext}" na galeria e gostaria de saber mais sobre aulas ou encomendas.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#122620]/20 hover:border-[#122620] text-[#122620] px-5 py-2.5 rounded-md text-xs font-semibold transition-colors"
                >
                  <span>Ir direto para o WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                {visiblePieces.length > 1 && (
                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + visiblePieces.length) %
                            visiblePieces.length
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#122620]/15 text-xs font-medium hover:bg-[#F1EDE4] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Anterior</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % visiblePieces.length)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#122620]/15 text-xs font-medium hover:bg-[#F1EDE4] transition-colors cursor-pointer"
                    >
                      <span>Próxima</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
