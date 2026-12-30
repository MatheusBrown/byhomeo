import { ArrowRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../data/subjectsData';

export interface StudyGuideItem {
  id: 'fisiologia' | 'bioquimica' | 'inmunologia';
  title: string;
  erasSubtitle: string;
  recommendedBook: string;
  image: string;
  imageAlt: string;
}

const STUDY_GUIDES: StudyGuideItem[] = [
  {
    id: 'fisiologia',
    title: 'Fisiología',
    erasSubtitle: '1.ª, 2.ª y 3.ª Era',
    recommendedBook: 'Guyton & Hall 2026',
    image: '/assets/aistudio/Fisiologia_2eaed41e.jpeg',
    imageAlt:
      'Apunte impreso de Fisiología By.Homeo con cronograma de temas y guía de estudio sobre escritorio',
  },
  {
    id: 'bioquimica',
    title: 'Bioquímica',
    erasSubtitle: '1.ª y 2.ª Era',
    recommendedBook: 'Harper',
    image: '/assets/aistudio/Bioquimica_2320e3d7.jpeg',
    imageAlt:
      'Apunte impreso de Bioquímica By.Homeo con cronograma de temas y guía de estudio sobre escritorio',
  },
  {
    id: 'inmunologia',
    title: 'Inmunología',
    erasSubtitle: '1.ª Era',
    recommendedBook: 'Abbas',
    image: '/assets/aistudio/inmunologia_849039f1.jpeg',
    imageAlt:
      'Apunte impreso de Inmunología By.Homeo con cronograma de temas y guía de estudio sobre escritorio',
  },
];

function buildWhatsAppBuyUrl(guide: StudyGuideItem): string {
  const message = `¡Hola! Quiero comprar el apunte de ${guide.title} (${guide.erasSubtitle}) de ${SITE_CONFIG.brandName}.`;
  try {
    const url = new URL(SITE_CONFIG.whatsappUrl);
    url.searchParams.set('text', message);
    return url.toString();
  } catch {
    const sep = SITE_CONFIG.whatsappUrl.includes('?') ? '&' : '?';
    return `${SITE_CONFIG.whatsappUrl}${sep}text=${encodeURIComponent(message)}`;
  }
}

export function StudyGuidesGallerySection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="apuntes"
      aria-labelledby="apuntes-gallery-heading"
      className="scroll-mt-12 w-full border-y border-[#F0F0F0] dark:border-[#222226] bg-[#F5F5F7] dark:bg-[#0D0D10] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
        {/* Section Header — Apple Gallery Style */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0E4D3A] dark:text-[#34D399] mb-2">
              Guías de estudio By.Homeo
            </p>
            <h2
              id="apuntes-gallery-heading"
              className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#1D1D1F] dark:text-[#F5F5F7]"
            >
              Apuntes
            </h2>
          </div>

          <p className="text-[14px] sm:text-[15px] text-[#6E6E73] dark:text-[#A1A1A6] max-w-sm leading-[1.5]">
            Cronogramas, esquemas y resúmenes completos organizados por Era.
          </p>
        </div>

        {/* 3-Column Study-Guide Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STUDY_GUIDES.map((guide) => {
            const isFallback = failedImages[guide.id];
            const whatsappHref = buildWhatsAppBuyUrl(guide);

            return (
              <article
                key={guide.id}
                className="group flex flex-col justify-between rounded-[28px] bg-white dark:bg-[#141416] border border-[#E8E8ED] dark:border-[#242429] p-6 sm:p-7 shadow-[0_18px_44px_-30px_rgba(0,0,0,0.14)] dark:shadow-none transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-28px_rgba(0,0,0,0.18)] dark:hover:border-[#34343C]"
              >
                <div>
                  {/* Card Header Copy */}
                  <div className="mb-5">
                    <p className="text-[12px] font-medium text-[#6E6E73] dark:text-[#8E8E93] mb-1">
                      Apunte completo
                    </p>
                    <h3 className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {guide.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] sm:text-[15px] font-medium text-[#515154] dark:text-[#A1A1A6]">
                      {guide.erasSubtitle}
                    </p>
                  </div>

                  {/* Study-Desk Photo (3:4 native ratio preserves full printed schedule) */}
                  <div className="relative aspect-[3/4] w-full rounded-[20px] overflow-hidden bg-[#F2F2F5] dark:bg-[#1C1C1E] ring-1 ring-black/[0.04] dark:ring-white/[0.06]">
                    {!isFallback ? (
                      <img
                        src={guide.image}
                        alt={guide.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [guide.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FAFAFA] dark:bg-[#1C1C1E]">
                        <BookOpen className="w-9 h-9 text-[#AEAEB2] mb-2" strokeWidth={1.5} />
                        <span className="text-[14px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {guide.title}
                        </span>
                        <span className="text-[12px] text-[#6E6E73] dark:text-[#8E8E93] mt-0.5">
                          {guide.erasSubtitle}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Button + Subtle Textbook Attribution */}
                <div className="mt-6">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-checkout-subject={guide.id}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0E4D3A] hover:bg-[#0B3E2E] dark:bg-[#2EB68B] dark:hover:bg-[#259E78] text-white dark:text-[#071A13] text-[14px] font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A]/40 dark:focus-visible:ring-[#2EB68B]/50"
                  >
                    <span>Comprar Apunte</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>

                  <p className="mt-3 text-center text-[12px] leading-[1.45] text-[#6E6E73] dark:text-[#8E8E93] px-1">
                    Hecho 100% con el libro actualizado recomendado por la facultad:{' '}
                    <span className="font-medium text-[#424245] dark:text-[#D1D1D6]">
                      {guide.recommendedBook}
                    </span>
                    .
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
