import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';

type TimelineSubject = 'Fisiología' | 'Bioquímica' | 'Inmunología';

interface MedicineMilestone {
  id: string;
  figureNumber: string;
  year: string;
  shortName: string;
  fullName: string;
  initials: string;
  wikiTitle: string;
  discovery: string;
  summary: string;
  subject: TimelineSubject;
  eraNote: string;
  portraitAlt: string;
  position: 'above' | 'below';
}

const MILESTONES: MedicineMilestone[] = [
  {
    id: 'hipocrates',
    figureNumber: '01',
    year: '460 a.C.',
    shortName: 'Hipócrates',
    fullName: 'Hipócrates de Cos',
    initials: 'HC',
    wikiTitle: 'Hippocrates',
    discovery: 'Padre de la Medicina y la observación clínica',
    summary:
      'Separó la medicina de la superstición al afirmar que toda enfermedad responde a causas naturales observables. Instauró el examen clínico metódico, el seguimiento del pronóstico y los cimientos de la ética médica.',
    subject: 'Fisiología',
    eraNote: 'Medicina clásica',
    portraitAlt: 'Retrato clásico de Hipócrates de Cos',
    position: 'above',
  },
  {
    id: 'harvey',
    figureNumber: '02',
    year: '1628',
    shortName: 'William Harvey',
    fullName: 'William Harvey',
    initials: 'WH',
    wikiTitle: 'William_Harvey',
    discovery: 'Descubrimiento de la circulación sanguínea',
    summary:
      'En De Motu Cordis demostró que el corazón actúa como una bomba muscular que impulsa la sangre en un circuito cerrado y continuo. Su enfoque cuantitativo inauguró la fisiología experimental moderna.',
    subject: 'Fisiología',
    eraNote: 'Revolución científica',
    portraitAlt: 'Retrato histórico de William Harvey',
    position: 'below',
  },
  {
    id: 'jenner',
    figureNumber: '03',
    year: '1796',
    shortName: 'Edward Jenner',
    fullName: 'Edward Jenner',
    initials: 'EJ',
    wikiTitle: 'Edward_Jenner',
    discovery: 'Primera vacuna (viruela) y origen de la vacunación',
    summary:
      'Comprobó que la inoculación con viruela bovina confería inmunidad frente a la viruela humana, logrando la primera vacunación documentada. Sentó las bases prácticas de la inmunología y la prevención masiva.',
    subject: 'Inmunología',
    eraNote: 'Inmunización pionera',
    portraitAlt: 'Retrato histórico de Edward Jenner',
    position: 'above',
  },
  {
    id: 'bernard',
    figureNumber: '04',
    year: '1865',
    shortName: 'Claude Bernard',
    fullName: 'Claude Bernard',
    initials: 'CB',
    wikiTitle: 'Claude_Bernard',
    discovery: 'Concepto de medio interno y homeostasis',
    summary:
      'Formuló el principio de la constancia del medio interno (milieu intérieur) como condición esencial para la vida libre, pilar de la homeostasis moderna. También describió la función glucogénica hepática y consolidó la medicina experimental.',
    subject: 'Fisiología',
    eraNote: 'Medicina experimental',
    portraitAlt: 'Retrato histórico de Claude Bernard',
    position: 'below',
  },
  {
    id: 'koch',
    figureNumber: '05',
    year: '1882',
    shortName: 'Robert Koch',
    fullName: 'Robert Koch',
    initials: 'RK',
    wikiTitle: 'Robert_Koch',
    discovery: 'Postulados de Koch y agente de la tuberculosis',
    summary:
      'Identificó a Mycobacterium tuberculosis y estableció los postulados experimentales que permiten vincular un microorganismo específico con su enfermedad. Recibió el Premio Nobel en 1905 y transformó el diagnóstico microbiológico.',
    subject: 'Inmunología',
    eraNote: 'Bacteriología moderna',
    portraitAlt: 'Retrato histórico de Robert Koch',
    position: 'above',
  },
  {
    id: 'pasteur',
    figureNumber: '06',
    year: '1885',
    shortName: 'Louis Pasteur',
    fullName: 'Louis Pasteur',
    initials: 'LP',
    wikiTitle: 'Louis_Pasteur',
    discovery: 'Teoría germinal y vacuna antirrábica',
    summary:
      'Demostró que microorganismos específicos causan las infecciones y refutó la generación espontánea. Desarrolló vacunas atenuadas —incluida la antirrábica— que cambiaron para siempre la inmunología y la salud pública.',
    subject: 'Inmunología',
    eraNote: 'Era microbiológica',
    portraitAlt: 'Retrato histórico de Louis Pasteur',
    position: 'below',
  },
  {
    id: 'landsteiner',
    figureNumber: '07',
    year: '1901',
    shortName: 'Karl Landsteiner',
    fullName: 'Karl Landsteiner',
    initials: 'KL',
    wikiTitle: 'Karl_Landsteiner',
    discovery: 'Descubrimiento de los grupos sanguíneos ABO',
    summary:
      'Describió los antígenos eritrocitarios y los anticuerpos séricos que definen el sistema ABO, explicando las reacciones hemolíticas. Su hallazgo hizo seguras las transfusiones sanguíneas y le valió el Premio Nobel en 1930.',
    subject: 'Inmunología',
    eraNote: 'Inmunohematología',
    portraitAlt: 'Retrato histórico de Karl Landsteiner',
    position: 'above',
  },
  {
    id: 'fleming',
    figureNumber: '08',
    year: '1928',
    shortName: 'Alexander Fleming',
    fullName: 'Alexander Fleming',
    initials: 'AF',
    wikiTitle: 'Alexander_Fleming',
    discovery: 'Descubrimiento de la penicilina, el primer antibiótico',
    summary:
      'Al observar que el hongo Penicillium notatum inhibía el crecimiento de estafilococos en sus cultivos, descubrió la penicilina. Inició la era antibiótica, salvando millones de vidas frente a infecciones antes mortales.',
    subject: 'Inmunología',
    eraNote: 'Era antibiótica',
    portraitAlt: 'Retrato histórico de Alexander Fleming',
    position: 'below',
  },
  {
    id: 'houssay',
    figureNumber: '09',
    year: '1947',
    shortName: 'Bernardo Houssay',
    fullName: 'Bernardo Alberto Houssay',
    initials: 'BH',
    wikiTitle: 'Bernardo_Houssay',
    discovery: 'Papel de la hipófisis en la regulación de la glucosa; Premio Nobel',
    summary:
      'Demostró el rol fundamental del lóbulo anterior de la hipófisis en el metabolismo de los hidratos de carbono y la diabetes. Primer latinoamericano en recibir el Premio Nobel de Fisiología o Medicina y referente de la ciencia argentina.',
    subject: 'Fisiología',
    eraNote: 'Endocrinología · Premio Nobel',
    portraitAlt: 'Retrato histórico de Bernardo Houssay',
    position: 'above',
  },
  {
    id: 'franklin',
    figureNumber: '10',
    year: '1953',
    shortName: 'Rosalind Franklin',
    fullName: 'Rosalind Franklin',
    initials: 'RF',
    wikiTitle: 'Rosalind_Franklin',
    discovery: 'Fotografía 51, clave para revelar la estructura del ADN',
    summary:
      'Mediante cristalografía de rayos X obtuvo la célebre Fotografía 51, evidencia experimental decisiva para dilucidar la doble hélice del ADN. Su precisión técnica abrió el camino a la bioquímica y la genética molecular moderna.',
    subject: 'Bioquímica',
    eraNote: 'Biología molecular',
    portraitAlt: 'Retrato histórico de Rosalind Franklin',
    position: 'below',
  },
];

// Module-level cache so portraits persist seamlessly across tab switches
const wikiPortraitCache: Record<string, string | null> = {};

interface WikipediaSummaryResponse {
  thumbnail?: {
    source?: string;
  };
  originalimage?: {
    source?: string;
  };
}

function ArchivalFallbackMedallion({
  milestone,
  isActive,
}: {
  milestone: MedicineMilestone;
  isActive: boolean;
}) {
  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center transition-colors duration-300 ${
        isActive
          ? 'bg-[#0B4635] text-white'
          : 'bg-[#F3F3F1] dark:bg-[#1B1D1C] text-[#1D1D1F] dark:text-[#EAEAEF]'
      }`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-35"
      >
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="2 3"
        />
        <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="0.5" />
      </svg>

      <span className="relative z-10 font-mono text-[10px] tracking-[0.14em] opacity-65 mb-0.5">
        FIG.{milestone.figureNumber}
      </span>
      <span className="relative z-10 text-[24px] font-bold tracking-[-0.04em] leading-none">
        {milestone.initials}
      </span>
    </div>
  );
}

export function MedicineTimeline() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const draggedDistanceRef = useRef(0);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [portraitUrls, setPortraitUrls] = useState<Record<string, string | null>>(() => ({
    ...wikiPortraitCache,
  }));
  const [failedPortraits, setFailedPortraits] = useState<Record<string, boolean>>({});
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const activeId = hoveredId ?? pinnedId;
  const activeMilestone = MILESTONES.find((m) => m.id === activeId) ?? null;

  // Dynamically fetch reliable historical portrait thumbnails from Wikipedia REST Summary API
  useEffect(() => {
    let isCancelled = false;
    const controller = new AbortController();

    const missing = MILESTONES.filter(
      (milestone) => !(milestone.id in wikiPortraitCache)
    );

    if (missing.length === 0) {
      return;
    }

    const fetchAllPortraits = async () => {
      await Promise.all(
        missing.map(async (milestone) => {
          try {
            const response = await fetch(
              `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
                milestone.wikiTitle
              )}`,
              {
                signal: controller.signal,
                headers: {
                  Accept: 'application/json',
                },
              }
            );

            if (!response.ok) {
              wikiPortraitCache[milestone.id] = null;
              return;
            }

            const data = (await response.json()) as WikipediaSummaryResponse;
            const resolvedUrl =
              data.thumbnail?.source ?? data.originalimage?.source ?? null;

            wikiPortraitCache[milestone.id] = resolvedUrl;

            if (!isCancelled && resolvedUrl) {
              setPortraitUrls((prev) => ({
                ...prev,
                [milestone.id]: resolvedUrl,
              }));
            }
          } catch {
            if (!controller.signal.aborted) {
              wikiPortraitCache[milestone.id] = null;
            }
          }
        })
      );
    };

    void fetchAllPortraits();

    return () => {
      isCancelled = true;
      controller.abort();
    };
  }, []);

  const updateScrollBounds = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollBounds();
    window.addEventListener('resize', updateScrollBounds);
    return () => window.removeEventListener('resize', updateScrollBounds);
  }, [updateScrollBounds]);

  const handleScrollStep = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const offset = direction === 'left' ? -380 : 380;
    el.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const handlePointerDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.pageX;
    dragStartScrollRef.current = el.scrollLeft;
    draggedDistanceRef.current = 0;
  };

  const handlePointerMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    const delta = e.pageX - dragStartXRef.current;
    draggedDistanceRef.current = Math.abs(delta);
    if (draggedDistanceRef.current > 4) {
      el.scrollLeft = dragStartScrollRef.current - delta;
    }
  };

  const handlePointerEnd = () => {
    isDraggingRef.current = false;
  };

  const handleSelectMilestone = (id: string) => {
    if (draggedDistanceRef.current > 8) return;
    setPinnedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="historia-medicina"
      aria-labelledby="medicine-timeline-heading"
      className="scroll-mt-12 w-full border-b border-[#EAEAEF] dark:border-[#222226] bg-white dark:bg-[#0B0C0D] transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
        {/* Editorial Magazine Folio Bar */}
        <div className="flex items-center justify-between gap-4 pb-3 mb-7 border-b border-[#1D1D1F]/15 dark:border-white/15 text-[11px] font-mono tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
          <span>ARCHIVO EDITORIAL · 10 HITOS · 460 a.C. — 1953</span>
          <span className="hidden sm:inline">BY.HOMEO · CRONOLOGÍA MÉDICA</span>
        </div>

        {/* Masthead Header + Scroll Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-semibold text-[#0B4635] dark:text-[#34D399] tracking-[0.02em] mb-2">
              Infografía Interactiva
            </p>
            <h2
              id="medicine-timeline-heading"
              className="text-[36px] sm:text-[48px] lg:text-[54px] font-bold tracking-[-0.04em] leading-[1.02] text-[#111113] dark:text-[#F5F5F7]"
            >
              Historia de la Medicina
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.55] text-[#515154] dark:text-[#A1A1A6] max-w-xl">
              Mentes que transformaron la Fisiología, Bioquímica e Inmunología
            </p>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
            <span className="text-[12px] text-[#86868B] dark:text-[#8E8E93]">
              Deslizá y tocá o pasá el cursor por cada figura
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScrollStep('left')}
                disabled={!canScrollLeft}
                aria-label="Desplazar línea de tiempo hacia la izquierda"
                className="w-10 h-10 rounded-full border border-[#DCDCE2] dark:border-[#2C2C32] bg-white dark:bg-[#141517] text-[#1D1D1F] dark:text-[#F5F5F7] inline-flex items-center justify-center hover:border-[#0B4635] hover:text-[#0B4635] dark:hover:border-[#34D399] dark:hover:text-[#34D399] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollStep('right')}
                disabled={!canScrollRight}
                aria-label="Desplazar línea de tiempo hacia la derecha"
                className="w-10 h-10 rounded-full border border-[#DCDCE2] dark:border-[#2C2C32] bg-white dark:bg-[#141517] text-[#1D1D1F] dark:text-[#F5F5F7] inline-flex items-center justify-center hover:border-[#0B4635] hover:text-[#0B4635] dark:hover:border-[#34D399] dark:hover:text-[#34D399] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Editorial Spread Canvas */}
        <div
          className="relative"
          onMouseLeave={() => setHoveredId(null)}
        >
          {/* Left / Right Subtle Edge Gradients */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-12 z-20 bg-gradient-to-r from-white dark:from-[#0B0C0D] to-transparent transition-opacity duration-200 ${
              canScrollLeft ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-20 bg-gradient-to-l from-white dark:from-[#0B0C0D] to-transparent transition-opacity duration-200 ${
              canScrollRight ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div
            ref={scrollContainerRef}
            onScroll={updateScrollBounds}
            onMouseDown={handlePointerDown}
            onMouseMove={handlePointerMove}
            onMouseUp={handlePointerEnd}
            onMouseLeave={handlePointerEnd}
            className="overflow-x-auto no-scrollbar pb-4 pt-2 cursor-grab active:cursor-grabbing select-none"
          >
            {/* Wide 10-Milestone Editorial Track */}
            <div className="relative min-w-[1840px] sm:min-w-[2040px] h-[390px] sm:h-[420px] px-4 sm:px-6">
              {/* Decorative Curved Editorial Connecting Arcs & Dashed Central Axis */}
              <svg
                viewBox="0 0 2040 420"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                {/* Sweeping editorial orbital curves */}
                <path
                  d="M 100 120 Q 320 26, 520 210 T 940 122 T 1360 210 T 1780 124 Q 1910 86, 1980 210"
                  className="stroke-[#1D1D1F]/10 dark:stroke-white/10"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <path
                  d="M 120 296 Q 340 386, 560 210 T 980 298 T 1400 210 T 1820 302 Q 1930 330, 1995 218"
                  className="stroke-[#0B4635]/15 dark:stroke-[#34D399]/15"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
                <circle
                  cx="420"
                  cy="210"
                  r="145"
                  className="stroke-[#1D1D1F]/[0.05] dark:stroke-white/[0.06]"
                  strokeWidth="1"
                />
                <circle
                  cx="1020"
                  cy="210"
                  r="165"
                  className="stroke-[#0B4635]/[0.06] dark:stroke-[#34D399]/[0.07]"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="1620"
                  cy="210"
                  r="148"
                  className="stroke-[#1D1D1F]/[0.05] dark:stroke-white/[0.06]"
                  strokeWidth="1"
                />

                {/* Central Horizontal Axis Line (Fine Dashed) */}
                <line
                  x1="34"
                  y1="210"
                  x2="2006"
                  y2="210"
                  className="stroke-[#1D1D1F]/25 dark:stroke-white/25"
                  strokeWidth="1.25"
                  strokeDasharray="4 5"
                />
                <circle
                  cx="34"
                  cy="210"
                  r="3.2"
                  className="fill-[#0B4635] dark:fill-[#34D399]"
                />
                <circle
                  cx="2006"
                  cy="210"
                  r="3.2"
                  className="fill-[#0B4635] dark:fill-[#34D399]"
                />
              </svg>

              {/* 10 Alternating Milestones */}
              <ol className="relative z-10 grid grid-cols-10 h-full">
                {MILESTONES.map((milestone) => {
                  const isActive = activeId === milestone.id;
                  const isDimmed = activeId !== null && !isActive;
                  const isAbove = milestone.position === 'above';
                  const portraitSrc = portraitUrls[milestone.id];
                  const showPortrait =
                    Boolean(portraitSrc) && !failedPortraits[milestone.id];

                  return (
                    <li
                      key={milestone.id}
                      className="relative h-full flex flex-col items-center justify-center px-2"
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredId(milestone.id)}
                        onFocus={() => setHoveredId(milestone.id)}
                        onClick={() => handleSelectMilestone(milestone.id)}
                        aria-expanded={isActive}
                        aria-label={`${milestone.year}, ${milestone.fullName}: ${milestone.discovery}`}
                        className={`group relative w-full h-full flex flex-col items-center justify-center text-center cursor-pointer focus:outline-none transition-opacity duration-300 ${
                          isDimmed ? 'opacity-40' : 'opacity-100'
                        }`}
                      >
                        {/* TOP HALF (Above Axis) */}
                        <div className="h-[190px] sm:h-[205px] w-full flex flex-col items-center justify-end pb-5">
                          {isAbove ? (
                            <div className="flex flex-col items-center">
                              {/* Circular Archival Portrait */}
                              <div
                                className={`relative w-[108px] h-[108px] sm:w-[120px] sm:h-[120px] rounded-full p-1 transition-all duration-300 ease-out ${
                                  isActive
                                    ? 'scale-110 ring-2 ring-[#0B4635] dark:ring-[#34D399] shadow-[0_18px_36px_-14px_rgba(11,70,53,0.42)]'
                                    : 'ring-1 ring-[#1D1D1F]/18 dark:ring-white/20 shadow-[0_10px_24px_-16px_rgba(0,0,0,0.22)]'
                                } bg-white dark:bg-[#141517]`}
                              >
                                <div className="w-full h-full rounded-full overflow-hidden relative bg-[#F2F2F0] dark:bg-[#1A1C1B]">
                                  {showPortrait && portraitSrc ? (
                                    <>
                                      <img
                                        src={portraitSrc}
                                        alt={milestone.portraitAlt}
                                        referrerPolicy="no-referrer"
                                        loading="lazy"
                                        onError={() =>
                                          setFailedPortraits((prev) => ({
                                            ...prev,
                                            [milestone.id]: true,
                                          }))
                                        }
                                        className={`w-full h-full object-cover object-top transition-all duration-300 ${
                                          isActive
                                            ? 'grayscale-[25%] contrast-[1.15] saturate-[1.08]'
                                            : 'grayscale contrast-125'
                                        }`}
                                      />
                                      <div
                                        aria-hidden="true"
                                        className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
                                          isActive
                                            ? 'bg-[#0B4635]/12 opacity-100'
                                            : 'opacity-0'
                                        }`}
                                      />
                                    </>
                                  ) : (
                                    <ArchivalFallbackMedallion
                                      milestone={milestone}
                                      isActive={isActive}
                                    />
                                  )}
                                </div>
                                <span
                                  aria-hidden="true"
                                  className={`absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full font-mono text-[9.5px] font-semibold border transition-colors duration-200 ${
                                    isActive
                                      ? 'bg-[#0B4635] text-white border-[#0B4635] dark:bg-[#34D399] dark:text-[#071A13] dark:border-[#34D399]'
                                      : 'bg-white dark:bg-[#18191B] text-[#6E6E73] dark:text-[#A1A1A6] border-[#DCDCE2] dark:border-[#2E2E35]'
                                  }`}
                                >
                                  {milestone.figureNumber}
                                </span>
                              </div>

                              {/* Vertical Editorial Drop Stem */}
                              <div
                                aria-hidden="true"
                                className={`w-px h-7 mt-2 transition-colors duration-300 ${
                                  isActive
                                    ? 'bg-[#0B4635] dark:bg-[#34D399]'
                                    : 'border-l border-dashed border-[#1D1D1F]/30 dark:border-white/25'
                                }`}
                              />
                            </div>
                          ) : (
                            <div className="flex flex-col items-center pb-1">
                              <span
                                className={`font-display text-[32px] sm:text-[38px] font-bold tracking-[-0.045em] leading-none tabular-nums transition-colors duration-200 ${
                                  isActive
                                    ? 'text-[#0B4635] dark:text-[#34D399]'
                                    : 'text-[#111113] dark:text-[#F5F5F7]'
                                }`}
                              >
                                {milestone.year}
                              </span>
                              <span className="mt-2 text-[13.5px] sm:text-[14px] font-semibold leading-snug text-[#1D1D1F] dark:text-[#E5E5EA] max-w-[164px]">
                                {milestone.shortName}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* CENTRAL TIMELINE AXIS NODE */}
                        <div className="relative z-20 flex items-center justify-center h-0">
                          <span
                            aria-hidden="true"
                            className={`rounded-full transition-all duration-300 ${
                              isActive
                                ? 'w-4 h-4 bg-[#0B4635] dark:bg-[#34D399] ring-[6px] ring-[#0B4635]/18 dark:ring-[#34D399]/22'
                                : 'w-2.5 h-2.5 bg-[#1D1D1F] dark:bg-[#F5F5F7] ring-4 ring-white dark:ring-[#0B0C0D]'
                            }`}
                          />
                        </div>

                        {/* BOTTOM HALF (Below Axis) */}
                        <div className="h-[190px] sm:h-[205px] w-full flex flex-col items-center justify-start pt-5">
                          {isAbove ? (
                            <div className="flex flex-col items-center pt-1">
                              <span
                                className={`font-display text-[32px] sm:text-[38px] font-bold tracking-[-0.045em] leading-none tabular-nums transition-colors duration-200 ${
                                  isActive
                                    ? 'text-[#0B4635] dark:text-[#34D399]'
                                    : 'text-[#111113] dark:text-[#F5F5F7]'
                                }`}
                              >
                                {milestone.year}
                              </span>
                              <span className="mt-2 text-[13.5px] sm:text-[14px] font-semibold leading-snug text-[#1D1D1F] dark:text-[#E5E5EA] max-w-[164px]">
                                {milestone.shortName}
                              </span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center">
                              {/* Vertical Editorial Drop Stem */}
                              <div
                                aria-hidden="true"
                                className={`w-px h-7 mb-2 transition-colors duration-300 ${
                                  isActive
                                    ? 'bg-[#0B4635] dark:bg-[#34D399]'
                                    : 'border-l border-dashed border-[#1D1D1F]/30 dark:border-white/25'
                                }`}
                              />

                              {/* Circular Archival Portrait */}
                              <div
                                className={`relative w-[108px] h-[108px] sm:w-[120px] sm:h-[120px] rounded-full p-1 transition-all duration-300 ease-out ${
                                  isActive
                                    ? 'scale-110 ring-2 ring-[#0B4635] dark:ring-[#34D399] shadow-[0_18px_36px_-14px_rgba(11,70,53,0.42)]'
                                    : 'ring-1 ring-[#1D1D1F]/18 dark:ring-white/20 shadow-[0_10px_24px_-16px_rgba(0,0,0,0.22)]'
                                } bg-white dark:bg-[#141517]`}
                              >
                                <div className="w-full h-full rounded-full overflow-hidden relative bg-[#F2F2F0] dark:bg-[#1A1C1B]">
                                  {showPortrait && portraitSrc ? (
                                    <>
                                      <img
                                        src={portraitSrc}
                                        alt={milestone.portraitAlt}
                                        referrerPolicy="no-referrer"
                                        loading="lazy"
                                        onError={() =>
                                          setFailedPortraits((prev) => ({
                                            ...prev,
                                            [milestone.id]: true,
                                          }))
                                        }
                                        className={`w-full h-full object-cover object-top transition-all duration-300 ${
                                          isActive
                                            ? 'grayscale-[25%] contrast-[1.15] saturate-[1.08]'
                                            : 'grayscale contrast-125'
                                        }`}
                                      />
                                      <div
                                        aria-hidden="true"
                                        className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
                                          isActive
                                            ? 'bg-[#0B4635]/12 opacity-100'
                                            : 'opacity-0'
                                        }`}
                                      />
                                    </>
                                  ) : (
                                    <ArchivalFallbackMedallion
                                      milestone={milestone}
                                      isActive={isActive}
                                    />
                                  )}
                                </div>
                                <span
                                  aria-hidden="true"
                                  className={`absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full font-mono text-[9.5px] font-semibold border transition-colors duration-200 ${
                                    isActive
                                      ? 'bg-[#0B4635] text-white border-[#0B4635] dark:bg-[#34D399] dark:text-[#071A13] dark:border-[#34D399]'
                                      : 'bg-white dark:bg-[#18191B] text-[#6E6E73] dark:text-[#A1A1A6] border-[#DCDCE2] dark:border-[#2E2E35]'
                                  }`}
                                >
                                  {milestone.figureNumber}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Sleek Expandable Editorial Detail Card (Reveals smoothly on hover/tap) */}
          <div
            className={`grid transition-all duration-300 ease-out ${
              activeMilestone
                ? 'grid-rows-[1fr] opacity-100 mt-4'
                : 'grid-rows-[0fr] opacity-0 mt-0'
            }`}
          >
            <div className="overflow-hidden">
              {activeMilestone && (
                <article
                  key={activeMilestone.id}
                  className="rounded-[24px] border border-[#E5E5EA] dark:border-[#26282C] bg-[#FAFAFA] dark:bg-[#121415] p-6 sm:p-8 animate-subtle-fade"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-[12px] font-bold tracking-[0.06em] text-[#0B4635] dark:text-[#34D399] tabular-nums">
                          {activeMilestone.year}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[#C7C7CC] dark:text-[#48484A]"
                        >
                          ·
                        </span>
                        <span className="text-[12px] font-medium text-[#6E6E73] dark:text-[#8E8E93]">
                          {activeMilestone.eraNote}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#0B4635] text-white dark:bg-[#34D399]/18 dark:text-[#34D399] dark:border dark:border-[#34D399]/35">
                          {activeMilestone.subject}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#111113] dark:text-[#F5F5F7] leading-tight">
                          {activeMilestone.fullName}
                        </h3>
                        <p className="mt-1 text-[14.5px] sm:text-[15.5px] font-semibold text-[#0B4635] dark:text-[#34D399]">
                          {activeMilestone.discovery}
                        </p>
                      </div>

                      <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#424245] dark:text-[#D1D1D6]">
                        {activeMilestone.summary}
                      </p>
                    </div>

                    {pinnedId && (
                      <button
                        type="button"
                        onClick={() => {
                          setPinnedId(null);
                          setHoveredId(null);
                        }}
                        aria-label="Cerrar ficha histórica"
                        className="self-end sm:self-start w-8 h-8 rounded-full border border-[#E2E2E7] dark:border-[#2C2E33] bg-white dark:bg-[#191B1D] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </article>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
