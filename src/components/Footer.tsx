import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHOTOS,
  STUDIO_ADDRESS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/atelierData';
import { gsap, prefersReducedMotion, registerFadeInUp } from '../lib/gsapSetup';
import { AtelierImage } from './AtelierImage';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !footerRef.current) return;

    const ctx = gsap.context(() => {
      if (footerRef.current) {
        registerFadeInUp(footerRef.current);
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'Olá, Márciah! Gostaria de falar com o ateliê.'
  );

  return (
    <footer
      ref={footerRef}
      className="bg-[#071410] text-[#E6E2D8]/75 pt-16 pb-24 sm:pb-16 border-t border-[#FAF8F4]/10"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div
          data-fade-group
          className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F4]/10"
        >
          <div data-fade-up className="md:col-span-5">
            <a
              href="#inicio"
              className="inline-flex items-center gap-3.5 group"
            >
              <span className="w-11 h-11 rounded-full overflow-hidden ring-1 ring-[#FAF8F4]/30 shrink-0">
                <AtelierImage
                  src={PHOTOS.logo}
                  alt="Logo Márciah Abreu Mosaicos"
                  className="w-full h-full object-contain"
                />
              </span>
              <span className="font-serif text-xl font-medium text-[#FAF8F4] group-hover:text-[#D4A94F] transition-colors">
                Márciah Abreu Mosaicos
              </span>
            </a>
            <p className="mt-4 text-sm text-[#E6E2D8]/65 leading-relaxed max-w-sm">
              Ateliê de criação, ensino presencial e obras sob encomenda. Arte manual dedicada à presença, técnica e cuidado com a mente.
            </p>
          </div>

          <div data-fade-up className="md:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#E4C27D] mb-4">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#quadro-mosaico" className="hover:text-[#FAF8F4] transition-colors">
                  A Arte do Encaixe
                </a>
              </li>
              <li>
                <a href="#ciencia" className="hover:text-[#FAF8F4] transition-colors">
                  Benefícios e Neurociência
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-[#FAF8F4] transition-colors">
                  Márciah &amp; Método
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#FAF8F4] transition-colors">
                  Depoimentos em Vídeo
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-[#FAF8F4] transition-colors">
                  Obras e Galeria
                </a>
              </li>
              <li>
                <a href="#cursos" className="hover:text-[#FAF8F4] transition-colors">
                  Cursos e Encomendas
                </a>
              </li>
            </ul>
          </div>

          <div data-fade-up className="md:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#E4C27D] mb-4">
              Ateliê &amp; Contato
            </h3>
            <p className="text-sm text-[#E6E2D8]/75 leading-relaxed">
              {STUDIO_ADDRESS}
              <br />
              Aulas presenciais e envio de peças para todo o Brasil.
            </p>

            <div className="mt-4 flex flex-col gap-2.5 text-sm">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FAF8F4] hover:text-[#E4C27D] transition-colors w-fit"
              >
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#E6E2D8]/80 hover:text-[#E4C27D] transition-colors w-fit"
              >
                <span>Instagram: {INSTAGRAM_HANDLE}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#E6E2D8]/50">
          <p>© 2026 Márciah Abreu Mosaicos Artesanais. Todos os direitos reservados.</p>
          <p>Marília, São Paulo · Brasil</p>
        </div>
      </div>
    </footer>
  );
}
