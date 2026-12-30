import { ArrowRight, RotateCw } from 'lucide-react';
import { MouseEvent, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG, SubjectId } from '../data/subjectsData';

interface ShowcaseSubject {
  id: SubjectId;
  name: string;
  topicCount: string;
  tagline: string;
  meta: string;
  lightImage: string;
  darkImage: string;
  imageAlt: string;
}

const SHOWCASE_SUBJECTS: ShowcaseSubject[] = [
  {
    id: 'inmunologia',
    name: 'Inmunología',
    topicCount: '21 temas',
    tagline: 'Del reconocimiento innato a la tolerancia inmunológica.',
    meta: '3 unidades · 21 temas · Abbas',
    lightImage: '/src/assets/images/holo_inmunologia_antibody_1798403609797.jpg',
    darkImage:
      '/src/assets/images/holo_dark_inmunologia_antibody_1798404660774.jpg',
    imageAlt:
      'Holograma translúcido minimalista de anticuerpo molecular para Inmunología',
  },
  {
    id: 'fisiologia',
    name: 'Fisiología',
    topicCount: '49 temas',
    tagline: 'Sistemas del cuerpo humano explicados con precisión clínica.',
    meta: '3 ERAs · 49 temas · Guyton',
    lightImage: '/src/assets/images/holo_fisiologia_heart_1798403607045.jpg',
    darkImage:
      '/src/assets/images/holo_dark_fisiologia_heart_1798404659163.jpg',
    imageAlt:
      'Holograma translúcido minimalista de corazón anatómico para Fisiología',
  },
  {
    id: 'bioquimica',
    name: 'Bioquímica',
    topicCount: '48 temas',
    tagline: 'Rutas metabólicas, enzimas y señalización celular organizadas.',
    meta: '2 ERAs · 48 temas · Harper',
    lightImage: '/src/assets/images/holo_bioquimica_dna_1798403607860.jpg',
    darkImage: '/src/assets/images/holo_dark_bioquimica_dna_1798404658609.jpg',
    imageAlt:
      'Holograma translúcido minimalista de doble hélice de ADN para Bioquímica',
  },
];

interface Interactive3DCardProps {
  item: ShowcaseSubject;
  slot: 'left' | 'center' | 'right';
  isReplaying: boolean;
  onActivate: () => void;
}

function Interactive3DCard({
  item,
  slot,
  isReplaying,
  onActivate,
}: Interactive3DCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const baseRotateY = slot === 'left' ? 16 : slot === 'right' ? -16 : 0;
  const baseScale = slot === 'center' ? 1.06 : 0.86;
  const baseTranslateY = slot === 'center' ? -8 : 10;

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 24;
    const rx = (0.5 - py) * 18;
    setTilt({ rx, ry, hovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  const finalRotateX = isReplaying ? 8 : tilt.rx;
  const finalRotateY = isReplaying ? 0 : baseRotateY + tilt.ry;
  const finalScale = isReplaying
    ? 0.78
    : tilt.hovered
      ? baseScale * 1.05
      : baseScale;
  const finalTranslateY = isReplaying ? 26 : baseTranslateY;

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={onActivate}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={
          slot === 'center'
            ? `Abrir cronograma de ${item.name}`
            : `Destacar ${item.name}`
        }
        className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A]/35 dark:focus-visible:ring-[#2EB68B]/40 rounded-[32px] p-2"
      >
        {/* Hologram visual stage — mix-blend placed directly on the transformed element so it blends cleanly with the section backdrop in both Light & Dark modes */}
        <div
          className="relative w-[206px] h-[206px] sm:w-[248px] sm:h-[248px] lg:w-[282px] lg:h-[282px] mix-blend-multiply dark:mix-blend-screen transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: `perspective(1100px) translate3d(0, ${finalTranslateY}px, 0) rotateX(${finalRotateX}deg) rotateY(${finalRotateY}deg) scale(${finalScale})`,
            opacity: isReplaying ? 0 : slot === 'center' ? 1 : 0.9,
          }}
        >
          <div
            className={`w-full h-full flex items-center justify-center ${
              !tilt.hovered ? 'animate-holo-drift' : ''
            }`}
            style={{
              animationDelay:
                slot === 'left' ? '0.8s' : slot === 'right' ? '1.6s' : '0s',
            }}
          >
            {/* Light mode alabaster-ice translucent hologram */}
            <img
              src={item.lightImage}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              draggable={false}
              className="block dark:hidden w-full h-full object-contain select-none pointer-events-none contrast-[1.06] saturate-[1.06]"
              style={{
                maskImage:
                  'radial-gradient(closest-side, black 64%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(closest-side, black 64%, transparent 100%)',
              }}
            />

            {/* Dark mode luminous frost-white & emerald-teal crystal hologram */}
            <img
              src={item.darkImage}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              draggable={false}
              className="hidden dark:block w-full h-full object-contain select-none pointer-events-none brightness-[1.08] contrast-[1.06]"
              style={{
                maskImage:
                  'radial-gradient(closest-side, black 72%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(closest-side, black 72%, transparent 100%)',
              }}
            />
          </div>
        </div>

        {/* Soft floor hologram reflection ellipse */}
        <div
          aria-hidden="true"
          className={`pointer-events-none -mt-3 mb-2 rounded-full blur-[6px] transition-all duration-500 ${
            slot === 'center'
              ? 'w-[152px] h-[14px] bg-[radial-gradient(ellipse,rgba(14,77,58,0.18)_0%,rgba(91,143,168,0.12)_50%,transparent_76%)] dark:bg-[radial-gradient(ellipse,rgba(52,211,153,0.34)_0%,rgba(148,230,240,0.16)_52%,transparent_78%)]'
              : 'w-[112px] h-[11px] bg-[radial-gradient(ellipse,rgba(91,143,168,0.14)_0%,transparent_74%)] dark:bg-[radial-gradient(ellipse,rgba(52,211,153,0.20)_0%,transparent_76%)]'
          }`}
        />

        {/* Frosted minimalist label beneath each holographic specimen */}
        <div
          className={`mt-1 px-4 py-2 rounded-2xl text-center transition-all duration-300 ${
            slot === 'center'
              ? 'bg-white/65 dark:bg-white/[0.06] backdrop-blur-xl border border-white/85 dark:border-white/[0.12] shadow-[0_10px_28px_-14px_rgba(14,77,58,0.18)]'
              : 'bg-transparent border border-transparent group-hover:bg-white/45 dark:group-hover:bg-white/[0.05]'
          }`}
        >
          <p
            className={`text-[15px] sm:text-[17px] tracking-[-0.015em] transition-colors ${
              slot === 'center'
                ? 'font-semibold text-[#162228] dark:text-[#F2F7FA]'
                : 'font-medium text-[#5E6E78] dark:text-[#9EB0BC] group-hover:text-[#162228] dark:group-hover:text-[#F2F7FA]'
            }`}
          >
            {item.name}
          </p>
          <p className="text-[12px] text-[#6E7E88] dark:text-[#8A9BA6] mt-0.5 tabular-nums">
            {slot === 'center' ? (
              <span className="inline-flex items-center gap-1 text-[#0E4D3A] dark:text-[#34D399] font-medium">
                Abrir cronograma
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            ) : (
              item.meta.split(' · ')[1] ?? item.meta
            )}
          </p>
        </div>
      </button>
    </div>
  );
}

interface InteractiveSubjectsShowcaseProps {
  onNavigateSubject: (subjectId: SubjectId) => void;
}

export function InteractiveSubjectsShowcase({
  onNavigateSubject,
}: InteractiveSubjectsShowcaseProps) {
  // Index of the spotlighted (center) subject; defaults to Fisiología (index 1)
  const [centerIndex, setCenterIndex] = useState(1);
  const [isReplaying, setIsReplaying] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [writeRunKey, setWriteRunKey] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEnteredView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          setWriteRunKey((prev) => prev + 1);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  const leftIndex = (centerIndex + 2) % 3;
  const rightIndex = (centerIndex + 1) % 3;

  const focused = SHOWCASE_SUBJECTS[centerIndex];
  const orderedSlots: {
    item: ShowcaseSubject;
    slot: 'left' | 'center' | 'right';
    index: number;
  }[] = [
    { item: SHOWCASE_SUBJECTS[leftIndex], slot: 'left', index: leftIndex },
    {
      item: SHOWCASE_SUBJECTS[centerIndex],
      slot: 'center',
      index: centerIndex,
    },
    { item: SHOWCASE_SUBJECTS[rightIndex], slot: 'right', index: rightIndex },
  ];

  const handleReplay = () => {
    setIsReplaying(true);
    setHasEnteredView(true);
    setWriteRunKey((prev) => prev + 1);
    window.setTimeout(() => {
      setCenterIndex(1);
      setIsReplaying(false);
    }, 260);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Materias interactivas en estilo holograma"
      className="relative overflow-hidden w-full bg-gradient-to-b from-[#F8FAFD] via-[#F0F5F9] to-[#E8F0F6] dark:from-[#060A0C] dark:via-[#091014] dark:to-[#05080A] border-b border-[#E1EBF2] dark:border-white/[0.08] transition-colors duration-200"
    >
      {/* Ethereal Minimalist Holographic Backdrop & Architectural Signal Traces */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Soft radial central projection glow */}
        <div className="absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[340px] rounded-full bg-[radial-gradient(ellipse,rgba(14,77,58,0.08)_0%,rgba(118,186,210,0.12)_44%,transparent_74%)] dark:bg-[radial-gradient(ellipse,rgba(46,182,139,0.16)_0%,rgba(120,200,220,0.09)_46%,transparent_74%)] blur-2xl" />

        {/* Architectural curved neural/signal lines spanning the full showcase */}
        <svg
          viewBox="0 0 1200 620"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full opacity-75 dark:opacity-60"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Central concentric holographic projection halos */}
          <circle
            cx="600"
            cy="390"
            r="190"
            className="stroke-[#0E4D3A]/[0.10] dark:stroke-[#2EB68B]/[0.20]"
            strokeWidth="0.85"
            strokeDasharray="2 6"
          />
          <circle
            cx="600"
            cy="390"
            r="142"
            className="stroke-[#5B8FA8]/[0.14] dark:stroke-[#7EC4DB]/[0.20]"
            strokeWidth="0.7"
          />

          {/* Flowing left-to-center holographic connection curves */}
          <path
            d="M 40 340 C 160 340, 210 385, 310 385 C 395 385, 430 365, 488 365"
            className="stroke-[#5B8FA8]/[0.24] dark:stroke-[#7EC4DB]/[0.26]"
            strokeWidth="0.85"
          />
          <path
            d="M 20 390 C 170 390, 230 398, 325 398 C 405 398, 438 390, 472 390"
            className="stroke-[#0E4D3A]/[0.18] dark:stroke-[#2EB68B]/[0.28]"
            strokeWidth="0.85"
          />
          <path
            d="M 55 445 C 175 445, 225 415, 320 415 C 398 415, 432 422, 486 422"
            className="stroke-[#5B8FA8]/[0.20] dark:stroke-[#7EC4DB]/[0.22]"
            strokeWidth="0.85"
          />

          {/* Flowing center-to-right holographic connection curves */}
          <path
            d="M 712 365 C 770 365, 805 385, 890 385 C 990 385, 1040 340, 1160 340"
            className="stroke-[#5B8FA8]/[0.24] dark:stroke-[#7EC4DB]/[0.26]"
            strokeWidth="0.85"
          />
          <path
            d="M 728 390 C 762 390, 795 398, 875 398 C 970 398, 1030 390, 1180 390"
            className="stroke-[#0E4D3A]/[0.18] dark:stroke-[#2EB68B]/[0.28]"
            strokeWidth="0.85"
          />
          <path
            d="M 714 422 C 768 422, 802 415, 880 415 C 975 415, 1025 445, 1145 445"
            className="stroke-[#5B8FA8]/[0.20] dark:stroke-[#7EC4DB]/[0.22]"
            strokeWidth="0.85"
          />

          {/* Delicate vertical meridian ticks */}
          <line
            x1="600"
            y1="175"
            x2="600"
            y2="225"
            className="stroke-[#0E4D3A]/[0.14] dark:stroke-[#2EB68B]/[0.24]"
            strokeWidth="0.75"
          />

          {/* Micro synaptic/hologram data nodes */}
          <circle
            cx="310"
            cy="385"
            r="2.4"
            className="fill-[#5B8FA8]/45 dark:fill-[#7EC4DB]/70"
          />
          <circle
            cx="472"
            cy="390"
            r="2.2"
            fill="#D5A65E"
            fillOpacity="0.82"
          />
          <circle
            cx="728"
            cy="390"
            r="2.2"
            fill="#D5A65E"
            fillOpacity="0.82"
          />
          <circle
            cx="890"
            cy="385"
            r="2.4"
            className="fill-[#5B8FA8]/45 dark:fill-[#7EC4DB]/70"
          />
          <circle
            cx="488"
            cy="365"
            r="2"
            className="fill-[#0E4D3A]/35 dark:fill-[#2EB68B]/70"
          />
          <circle
            cx="712"
            cy="365"
            r="2"
            className="fill-[#0E4D3A]/35 dark:fill-[#2EB68B]/70"
          />
          <circle
            cx="600"
            cy="200"
            r="2"
            className="fill-[#0E4D3A]/30 dark:fill-[#2EB68B]/65"
          />
        </svg>

        {/* Whisper-quiet translucent vertical light refraction sweep */}
        <div className="animate-holo-scan absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-transparent via-white/40 dark:via-[#2EB68B]/[0.07] to-transparent" />
      </div>

      {/* No z-10 here so child mix-blend-multiply/screen blends directly with the section backdrop */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 relative">
        {/* Top-right frosted glass replay button */}
        <button
          type="button"
          onClick={handleReplay}
          aria-label="Reiniciar animación holográfica"
          title="Reiniciar vista"
          className="absolute top-6 right-5 sm:top-8 sm:right-8 w-9 h-9 rounded-full bg-white/65 dark:bg-white/[0.06] backdrop-blur-xl border border-white/85 dark:border-white/[0.12] hover:bg-white/90 dark:hover:bg-white/[0.12] text-[#162228] dark:text-[#F2F7FA] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A]/30 dark:focus-visible:ring-white/30"
        >
          <RotateCw
            className={`w-4 h-4 transition-transform duration-500 ${
              isReplaying ? 'rotate-180' : ''
            }`}
            strokeWidth={1.9}
          />
        </button>

        {/* Minimalist Holographic Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div
            key={`brand-write-${writeRunKey}`}
            className="inline-flex items-center justify-center gap-3 mb-5 relative pb-2"
          >
            <svg
              viewBox="-8 -8 342 330"
              className="h-9 sm:h-11 w-auto overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M0 12L60 0V124C71 104 99 91 133 91C180 91 210 124 210 186V310H155V186C155 150 137 131 111 131C82 131 60 148 60 176V310H5L0 12Z"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`fill-[#0E4D3A] stroke-[#0E4D3A] dark:fill-[#2EB68B] dark:stroke-[#2EB68B] transition-colors ${
                  hasEnteredView ? 'animate-logo-ink' : 'opacity-0'
                }`}
              />
              <circle
                cx="291"
                cy="279"
                r="33"
                fill="#D5A65E"
                className={hasEnteredView ? 'animate-logo-dot' : 'opacity-0'}
              />
            </svg>

            <h2 className="relative inline-block font-historical italic font-semibold text-[42px] sm:text-[58px] tracking-[0.015em] text-[#162228] dark:text-[#F2F7FA] leading-[0.95] pr-1.5">
              <span
                className={`inline-block ${
                  hasEnteredView ? 'animate-handwrite-text' : 'opacity-0'
                }`}
              >
                {SITE_CONFIG.brandName}
              </span>

              {/* Delicate gliding ink-nib cursor that traces the letters as they form */}
              {hasEnteredView && (
                <span
                  aria-hidden="true"
                  className="animate-handwrite-quill pointer-events-none absolute top-1/2 left-0 w-[2px] h-[68%] rounded-full bg-gradient-to-b from-[#D5A65E] via-[#0E4D3A] to-[#0E4D3A] dark:from-[#FFE373] dark:via-[#2EB68B] dark:to-[#2EB68B] shadow-[0_0_8px_rgba(213,166,94,0.55)]"
                />
              )}

              {/* Subtle hand-drawn antique ink flourish beneath the signature */}
              <svg
                viewBox="0 0 240 16"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 left-0 w-full h-3 overflow-visible"
              >
                <path
                  d="M4 11C52 4 128 3 196 7C214 8 228 7 236 4"
                  stroke="#D5A65E"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  className={hasEnteredView ? 'animate-flourish-ink' : 'opacity-0'}
                />
              </svg>
            </h2>
          </div>

          {/* Clean 3-Subject Selector showing only Subject Name & Topic Count */}
          <div
            role="tablist"
            aria-label="Materias y cantidad de temas"
            className="mx-auto inline-grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-white/65 dark:bg-white/[0.05] backdrop-blur-xl border border-white/85 dark:border-white/[0.10] shadow-[0_12px_30px_-18px_rgba(14,77,58,0.18)]"
          >
            {SHOWCASE_SUBJECTS.map((subject, idx) => {
              const isSelected = idx === centerIndex;
              return (
                <button
                  key={subject.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setCenterIndex(idx)}
                  className={`px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl transition-all duration-200 cursor-pointer flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A]/35 dark:focus-visible:ring-[#2EB68B]/40 ${
                    isSelected
                      ? 'bg-white dark:bg-[#131C1B] text-[#162228] dark:text-[#F2F7FA] shadow-[0_6px_18px_-10px_rgba(14,77,58,0.28)] ring-1 ring-[#0E4D3A]/15 dark:ring-[#2EB68B]/30'
                      : 'text-[#5E6E78] dark:text-[#8E9FA9] hover:text-[#162228] dark:hover:text-[#E5EEF4] hover:bg-white/45 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="text-[13px] sm:text-[15px] font-semibold tracking-[-0.015em] leading-tight whitespace-nowrap">
                    {subject.name}
                  </span>
                  <span
                    className={`mt-0.5 font-mono text-[11px] sm:text-[12px] tabular-nums leading-none whitespace-nowrap ${
                      isSelected
                        ? 'text-[#0E4D3A] dark:text-[#34D399] font-semibold'
                        : 'text-[#7A8A94] dark:text-[#768894]'
                    }`}
                  >
                    {subject.topicCount}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dual minimalist CTAs */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateSubject(focused.id)}
              className="px-5 py-2.5 rounded-full bg-[#0E4D3A] dark:bg-[#1E8E68] text-white text-[14px] font-medium hover:bg-[#0A3B2C] dark:hover:bg-[#167655] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A]/40 shadow-[0_12px_26px_-14px_rgba(14,77,58,0.55)]"
            >
              Explorar {focused.name}
            </button>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-white/60 dark:bg-white/[0.05] backdrop-blur-md border border-[#0E4D3A]/35 dark:border-[#2EB68B]/45 text-[#0E4D3A] dark:text-[#34D399] text-[14px] font-medium hover:bg-[#0E4D3A] dark:hover:bg-[#1E8E68] hover:text-white dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Apuntes
            </a>
          </div>
        </div>

        {/* Interactive Holographic Triptych Stage */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 items-center justify-items-center gap-6 md:gap-2">
          {orderedSlots.map(({ item, slot, index }) => (
            <Interactive3DCard
              key={item.id}
              item={item}
              slot={slot}
              isReplaying={isReplaying}
              onActivate={() => {
                if (slot === 'center') {
                  onNavigateSubject(item.id);
                } else {
                  setCenterIndex(index);
                }
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
