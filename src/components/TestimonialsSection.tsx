import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileText, Play, Volume2 } from 'lucide-react';
import { VIDEO_TESTIMONIALS, buildWhatsAppUrl } from '../data/atelierData';
import { gsap, prefersReducedMotion, registerFadeInUp } from '../lib/gsapSetup';

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [selectedId, setSelectedId] = useState<string>(VIDEO_TESTIMONIALS[0].id);
  const [showTranscript, setShowTranscript] = useState(false);
  const [startedVideos, setStartedVideos] = useState<Record<string, boolean>>({});

  const activeVideo =
    VIDEO_TESTIMONIALS.find((v) => v.id === selectedId) ?? VIDEO_TESTIMONIALS[0];
  const hasStarted = Boolean(startedVideos[activeVideo.id]);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (sectionRef.current) {
        registerFadeInUp(sectionRef.current);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelectVideo = (id: string) => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setSelectedId(id);
    setShowTranscript(false);
  };

  const handlePlay = () => {
    setStartedVideos((prev) => ({ ...prev, [activeVideo.id]: true }));
    videoRef.current?.play().catch(() => {
      // Native controls remain available if autoplay is blocked
    });
  };

  const handleSeekChapter = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    setStartedVideos((prev) => ({ ...prev, [activeVideo.id]: true }));
    video.currentTime = seconds;
    video.play().catch(() => {
      // Native controls fallback
    });
  };

  return (
    <section
      ref={sectionRef}
      id="depoimentos"
      aria-labelledby="depoimentos-heading"
      className="py-20 lg:py-28 bg-gradient-to-br from-[#071B16] via-[#0C241E] to-[#13362D] text-[#FAF8F4] border-b border-[#FAF8F4]/10"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div data-fade-group className="max-w-2xl mb-12 lg:mb-14">
          <p
            data-fade-up
            className="text-xs font-mono uppercase tracking-[0.16em] text-[#D4A94F] mb-3"
          >
            Depoimentos Reais em Vídeo
          </p>
          <h2
            id="depoimentos-heading"
            data-fade-up
            className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.14] font-normal text-[#FAF8F4] text-balance"
          >
            Ouça diretamente de quem vive o mosaico no ateliê há anos.
          </h2>
          <p
            data-fade-up
            className="mt-4 text-base text-[#E6E2D8]/80 leading-relaxed"
          >
            Relatos sem roteiro gravados por alunas que encontraram calma, reconstrução e expressão na bancada da Márciah.
          </p>
        </div>

        {/* Dual-Video Theater (Real video testimonials only) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Vertical 9:16 Video Player */}
          <div data-fade-up className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[330px] rounded-xl overflow-hidden border border-[#D4A94F]/35 bg-[#05120F] shadow-2xl relative aspect-[9/16]">
              <video
                key={activeVideo.id}
                ref={videoRef}
                src={`${activeVideo.videoUrl}#t=0.2`}
                controls
                playsInline
                preload="metadata"
                aria-label={`Depoimento em vídeo real de ${activeVideo.studentName}`}
                onPlay={() =>
                  setStartedVideos((prev) => ({ ...prev, [activeVideo.id]: true }))
                }
                className="w-full h-full object-cover"
              >
                Seu navegador não suporta a reprodução deste vídeo em HTML5.
              </video>

              {!hasStarted && (
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label={`Assistir depoimento de ${activeVideo.studentName}`}
                  className="absolute inset-0 bg-gradient-to-t from-[#061410]/85 via-transparent to-[#061410]/30 flex flex-col items-center justify-center p-6 text-center cursor-pointer group"
                >
                  <span className="w-16 h-16 rounded-full bg-[#D4A94F] text-[#081C17] flex items-center justify-center shadow-xl transition-transform duration-150 group-hover:scale-105">
                    <Play className="w-7 h-7 ml-0.5 fill-current" aria-hidden="true" />
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF8F4] bg-[#081C17]/85 px-3.5 py-1.5 rounded-md border border-white/15">
                    <Volume2 className="w-3.5 h-3.5 text-[#D4A94F]" aria-hidden="true" />
                    <span>
                      Assistir relato com áudio ({activeVideo.durationDisplay})
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Right: Video Selector Tabs + Editorial Details + Chapters + Transcript */}
          <div data-fade-up className="lg:col-span-7 flex flex-col gap-6">
            <div
              role="tablist"
              aria-label="Selecionar depoimento em vídeo"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {VIDEO_TESTIMONIALS.map((item) => {
                const isSelected = item.id === activeVideo.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectVideo(item.id)}
                    className={`text-left p-5 rounded-lg border transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#153C32] border-[#D4A94F]'
                        : 'bg-[#0A221C]/75 border-white/12 hover:bg-[#103028]/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-serif text-xl font-medium text-[#FAF8F4]">
                        {item.studentName}
                      </span>
                      <span className="text-xs font-mono text-[#D4A94F] tabular-nums">
                        {item.durationDisplay}
                      </span>
                    </div>
                    <p className="text-xs text-[#E6E2D8]/80">
                      {item.role} · {item.tenure}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-8 rounded-lg border border-white/12 bg-[#0A221C]/85">
              <p className="text-xs font-mono text-[#D4A94F] mb-2">
                {activeVideo.studentName} · {activeVideo.tenure}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FAF8F4] leading-snug mb-4 text-balance">
                {activeVideo.headline}
              </h3>
              <p className="text-sm sm:text-base text-[#E6E2D8]/90 leading-relaxed mb-5">
                {activeVideo.quote}
              </p>

              {/* Interactive chapter jumps when available */}
              {activeVideo.chapters && activeVideo.chapters.length > 0 && (
                <div className="mb-5 pt-5 border-t border-white/10">
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#E6E2D8]/60 mb-3">
                    Momentos do vídeo (clique para ir ao trecho)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {activeVideo.chapters.map((chapter) => (
                      <button
                        key={chapter.label}
                        type="button"
                        onClick={() => handleSeekChapter(chapter.time)}
                        className="text-left p-3 rounded-md bg-[#0D2B23] hover:bg-[#143D32] border border-white/10 transition-colors cursor-pointer"
                      >
                        <span className="block text-[11px] font-mono text-[#D4A94F] font-medium">
                          {chapter.label}
                        </span>
                        <span className="mt-1 block text-xs text-[#E6E2D8]/80 leading-snug">
                          {chapter.note}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-white/10 space-y-4">
                <p className="text-xs text-[#E6E2D8]/75 leading-relaxed">
                  <strong className="text-[#FAF8F4] font-medium">
                    Peças mostradas no vídeo:{' '}
                  </strong>
                  {activeVideo.piecesShown}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setShowTranscript((prev) => !prev)}
                    aria-expanded={showTranscript}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/15 hover:bg-white/10 text-xs font-medium text-[#FAF8F4] transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#D4A94F]" aria-hidden="true" />
                    <span>
                      {showTranscript
                        ? 'Ocultar transcrição'
                        : 'Ler transcrição completa'}
                    </span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Olá, Márciah! Assisti ao depoimento de ${activeVideo.studentName} e gostaria de saber sobre as aulas de mosaico.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E4C27D] hover:text-[#FAF8F4] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Quero viver essa experiência</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                {showTranscript && (
                  <div className="p-4 rounded-md bg-[#071914] border border-white/10">
                    <p className="text-xs sm:text-sm text-[#E6E2D8]/85 leading-relaxed">
                      {activeVideo.transcript}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
