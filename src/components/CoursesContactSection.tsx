import { FormEvent, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  COURSE_PATHS,
  InterestId,
  buildWhatsAppUrl,
  formatBrazilianPhone,
  isValidBrazilianPhone,
  sanitizeText,
} from '../data/atelierData';
import { gsap, prefersReducedMotion, registerFadeInUp } from '../lib/gsapSetup';

interface CoursesContactSectionProps {
  selectedInterest: InterestId;
  prefilledNote: string;
  onSelectInterest: (interest: InterestId) => void;
}

export function CoursesContactSection({
  selectedInterest,
  prefilledNote,
  onSelectInterest,
}: CoursesContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefilledNote) {
      setNotes(prefilledNote);
    }
  }, [prefilledNote]);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (sectionRef.current) {
        registerFadeInUp(sectionRef.current);
      }

      gsap.from('[data-course-card]', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-courses-grid]',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const selectedCourse =
    COURSE_PATHS.find((course) => course.id === selectedInterest) ??
    COURSE_PATHS[1];

  const cleanName = sanitizeText(name, 80);
  const cleanPhone = sanitizeText(phone, 20);
  const cleanCity = sanitizeText(city, 80);
  const cleanNotes = sanitizeText(notes, 240);

  const buildCustomMessage = () => {
    const parts = [
      `Olá, Márciah! Meu nome é ${cleanName || '[seu nome]'}${
        cleanCity ? ` (${cleanCity})` : ''
      }.`,
      `Tenho interesse em: ${selectedCourse.title}.`,
    ];

    if (cleanPhone) {
      parts.push(`Meu WhatsApp: ${cleanPhone}.`);
    }

    if (cleanNotes) {
      parts.push(`Detalhes: ${cleanNotes}`);
    }

    return parts.join(' ');
  };

  const hasValidName = cleanName.length >= 2;
  const hasPhoneInput = cleanPhone.replace(/\D/g, '').length > 0;
  const hasValidPhone = !hasPhoneInput || isValidBrazilianPhone(cleanPhone);
  const isReady = hasValidName && hasValidPhone;
  const whatsappUrl = buildWhatsAppUrl(buildCustomMessage());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!hasValidName) {
      setErrorMsg('Informe seu nome para preparar a mensagem de atendimento.');
      return;
    }
    if (!hasValidPhone) {
      setErrorMsg('Digite um WhatsApp válido com DDD (10 ou 11 números) ou deixe em branco.');
      return;
    }
    setErrorMsg(null);
  };

  const handleCopy = async () => {
    if (!hasValidName) {
      setErrorMsg('Informe seu nome antes de copiar a mensagem.');
      return;
    }
    if (!hasValidPhone) {
      setErrorMsg('Confira o número de WhatsApp antes de copiar a mensagem.');
      return;
    }
    setErrorMsg(null);
    try {
      await navigator.clipboard.writeText(buildCustomMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setErrorMsg('Não foi possível copiar automaticamente. Use o botão do WhatsApp ao lado.');
    }
  };

  const handleSelectCourseAndScroll = (courseId: InterestId) => {
    onSelectInterest(courseId);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="cursos"
      className="py-20 lg:py-28 bg-[#0C1F1A] text-[#FAF8F4]"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div data-fade-group className="max-w-2xl mb-14">
          <p
            data-fade-up
            className="text-xs font-mono uppercase tracking-[0.16em] text-[#D4A94F] mb-3"
          >
            Cursos, Oficinas &amp; Encomendas
          </p>
          <h2
            data-fade-up
            className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-[#FAF8F4] text-balance"
          >
            Escolha o formato ideal para o seu momento atual.
          </h2>
          <p
            data-fade-up
            className="mt-4 text-base text-[#E6E2D8]/80 leading-relaxed"
          >
            Turmas reduzidas em Marília/SP para acompanhamento individualizado, além de obras personalizadas enviadas com proteção para todo o Brasil.
          </p>
        </div>

        {/* 3 Aligned Course & Commission Cards */}
        <div
          data-courses-grid
          className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
        >
          {COURSE_PATHS.map((course) => {
            const isSelected = selectedInterest === course.id;
            return (
              <div
                key={course.id}
                data-course-card
                className={`rounded-lg p-7 lg:p-8 flex flex-col justify-between border transition-colors ${
                  course.featured || isSelected
                    ? 'bg-[#163028] border-[#D4A94F]'
                    : 'bg-[#132B24] border-[#FAF8F4]/12 hover:border-[#FAF8F4]/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[#D4A94F]">{course.kicker}</span>
                    <span className="text-[#E6E2D8]/60">{course.cadence}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-normal text-[#FAF8F4] leading-snug">
                    {course.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#E6E2D8]/80 leading-relaxed">
                    {course.description}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-[#FAF8F4]/10 space-y-2.5 text-sm text-[#E6E2D8]/90">
                    {course.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#D4A94F] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#FAF8F4]/10 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleSelectCourseAndScroll(course.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      course.featured
                        ? 'bg-[#D4A94F] hover:bg-[#E2B963] text-[#0C1F1A]'
                        : 'border border-[#FAF8F4]/25 hover:border-[#D4A94F] text-[#FAF8F4] hover:text-[#D4A94F]'
                    }`}
                  >
                    <span>{course.ctaLabel}</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(course.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#E6E2D8]/75 hover:text-[#D4A94F] transition-colors"
                  >
                    <span>Falar direto no WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Direct Inquiry Composer */}
        <div
          id="contato"
          data-fade-group
          className="mt-14 rounded-lg bg-[#FAF8F4] text-[#122620] p-7 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24"
        >
          <div data-fade-up className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#B85D3B] mb-2">
              Atendimento Direto com a Márciah
            </p>
            <h3 className="font-serif text-2xl sm:text-[28px] font-normal text-[#122620] leading-snug">
              Prefere enviar os detalhes do que procura?
            </h3>
            <p className="mt-3 text-sm text-[#122620]/75 leading-relaxed">
              Preencha seus dados para iniciar a conversa no WhatsApp já com o assunto selecionado — seja para consultar horários de turma ou descrever uma encomenda sob medida.
            </p>

            <div className="mt-6 pt-5 border-t border-[#122620]/10 space-y-2 text-xs text-[#122620]/70">
              <p className="font-mono uppercase tracking-[0.12em] text-[#122620]/50">
                Seleção atual
              </p>
              <p className="font-serif text-lg text-[#122620]">
                {selectedCourse.title}
              </p>
              <p>{selectedCourse.kicker} · {selectedCourse.cadence}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-5">
            <div>
              <span className="block text-xs font-medium text-[#122620] mb-2">
                Assunto principal
              </span>
              <div className="flex flex-wrap gap-2">
                {COURSE_PATHS.map((course) => {
                  const active = selectedInterest === course.id;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => onSelectInterest(course.id)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0C1F1A] text-[#FAF8F4] font-semibold'
                          : 'bg-white text-[#122620] border border-[#122620]/20 hover:border-[#122620]'
                      }`}
                    >
                      {course.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#122620] mb-1.5"
                >
                  Seu nome *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Ex.: Ana Paula"
                  className="w-full rounded-md bg-white border border-[#122620]/20 px-3.5 py-2.5 text-sm text-[#122620] placeholder:text-[#122620]/40 focus:border-[#122620] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-medium text-[#122620] mb-1.5"
                >
                  WhatsApp (opcional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatBrazilianPhone(e.target.value));
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="(14) 99999-9999"
                  className="w-full rounded-md bg-white border border-[#122620]/20 px-3.5 py-2.5 text-sm text-[#122620] placeholder:text-[#122620]/40 focus:border-[#122620] focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-city"
                  className="block text-xs font-medium text-[#122620] mb-1.5"
                >
                  Cidade / Estado
                </label>
                <input
                  id="contact-city"
                  type="text"
                  autoComplete="address-level2"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ex.: Marília, SP"
                  className="w-full rounded-md bg-white border border-[#122620]/20 px-3.5 py-2.5 text-sm text-[#122620] placeholder:text-[#122620]/40 focus:border-[#122620] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-notes"
                className="block text-xs font-medium text-[#122620] mb-1.5"
              >
                Observações (horário preferido ou ideia da peça)
              </label>
              <textarea
                id="contact-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Gostaria de saber os dias das turmas da tarde ou orçamento para placa residencial."
                className="w-full rounded-md bg-white border border-[#122620]/20 px-3.5 py-2.5 text-sm text-[#122620] placeholder:text-[#122620]/40 focus:border-[#122620] focus:outline-none resize-none"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs text-[#B85D3B] font-semibold">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {isReady ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0C1F1A] hover:bg-[#152D26] text-[#FAF8F4] px-6 py-3 rounded-md text-xs font-semibold whitespace-nowrap transition-colors"
                >
                  <span>Abrir conversa no WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#0C1F1A] hover:bg-[#152D26] text-[#FAF8F4] px-6 py-3 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                >
                  <span>Abrir conversa no WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 border border-[#122620]/20 hover:border-[#122620] text-[#122620] px-4 py-3 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copied ? 'Mensagem copiada' : 'Copiar texto'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
