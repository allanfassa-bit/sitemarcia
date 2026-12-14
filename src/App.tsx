import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import {
  InterestId,
  MARCIAH_MESSAGE_VIDEO,
  buildWhatsAppUrl,
} from './data/atelierData';
import { ScrollTrigger } from './lib/gsapSetup';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MosaicScrollAssembly } from './components/MosaicScrollAssembly';
import { ScienceSection } from './components/ScienceSection';
import { MasterSection } from './components/MasterSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { GallerySection } from './components/GallerySection';
import { CoursesContactSection } from './components/CoursesContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedInterest, setSelectedInterest] = useState<InterestId>(
    'formacao-profissional'
  );
  const [prefilledNote, setPrefilledNote] = useState('');
  const [isMarciahVideoOpen, setIsMarciahVideoOpen] = useState(false);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const timer = window.setTimeout(refresh, 450);
    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!isMarciahVideoOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMarciahVideoOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMarciahVideoOpen]);

  const handleReserveClick = (interest: InterestId) => {
    setSelectedInterest(interest);
    const target = document.getElementById('contato');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestWorkInquiry = (workTitle: string) => {
    setSelectedInterest('encomenda-sob-medida');
    setPrefilledNote(
      `Gostaria de saber sobre orçamento ou aula inspirada na obra "${workTitle}".`
    );
    const target = document.getElementById('contato');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#122620]">
      <Header onReserveClick={handleReserveClick} />

      <main className="flex-1">
        <HeroSection onOpenMarciahVideo={() => setIsMarciahVideoOpen(true)} />
        <MosaicScrollAssembly />
        <ScienceSection />
        <MasterSection />
        <TestimonialsSection />
        <GallerySection onRequestWorkInquiry={handleRequestWorkInquiry} />
        <CoursesContactSection
          selectedInterest={selectedInterest}
          prefilledNote={prefilledNote}
          onSelectInterest={setSelectedInterest}
        />
      </main>

      <Footer />

      {/* Direct WhatsApp Button (+55 14 98122-6355) */}
      <a
        href={buildWhatsAppUrl(
          'Olá, Márciah! Vim pelo site e gostaria de falar com você sobre aulas ou encomendas de mosaico.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com Márciah Abreu no WhatsApp"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:right-5 z-30 inline-flex items-center justify-center gap-2.5 w-12 h-12 sm:w-auto sm:h-auto rounded-full sm:rounded-md bg-[#0C1F1A] hover:bg-[#15352C] text-[#FAF8F4] border border-[#D4A94F]/60 sm:px-4 sm:py-3 text-xs font-semibold shadow-lg transition-colors duration-150"
      >
        <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 text-[#D4A94F] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">Falar com a Márciah</span>
      </a>

      {/* Accessible Video Modal: Recado da Bancada do Ateliê */}
      {isMarciahVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="marciah-video-title"
          className="fixed inset-0 z-50 bg-[#05100D]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setIsMarciahVideoOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-xl bg-[#0C1F1A] border border-[#D4A94F]/35 overflow-hidden shadow-2xl text-[#FAF8F4]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#FAF8F4]/12 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#D4A94F]">
                  {MARCIAH_MESSAGE_VIDEO.subtitle}
                </p>
                <h3
                  id="marciah-video-title"
                  className="font-serif text-xl font-normal text-[#FAF8F4]"
                >
                  {MARCIAH_MESSAGE_VIDEO.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsMarciahVideoOpen(false)}
                aria-label="Fechar vídeo"
                className="w-10 h-10 rounded-md border border-[#FAF8F4]/15 flex items-center justify-center text-[#FAF8F4] hover:bg-[#163028] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#05100D] flex justify-center">
              <video
                src={MARCIAH_MESSAGE_VIDEO.videoUrl}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[68vh] object-contain"
              />
            </div>

            <div className="px-5 py-4 border-t border-[#FAF8F4]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#E6E2D8]/80 leading-relaxed max-w-md">
                {MARCIAH_MESSAGE_VIDEO.description}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsMarciahVideoOpen(false);
                  handleReserveClick('oficina-presencial');
                }}
                className="bg-[#D4A94F] hover:bg-[#E2B963] text-[#081C17] px-4 py-2.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Quero conhecer o ateliê
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
