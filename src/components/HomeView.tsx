import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  MessageCircle,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  HERO_SLIDES,
  INSTAGRAM_POSTS,
  InstagramPost,
  SITE_CONFIG,
  SubjectId,
} from '../data/subjectsData';
import { ArgentinaHealthNewsSection } from './ArgentinaHealthNewsSection';
import { HomeTopRankingWidget } from './HomeTopRankingWidget';
import { InteractiveSubjectsShowcase } from './InteractiveSubjectsShowcase';
import { MedicineTimeline } from './MedicineTimeline';
import { StudyGuidesGallerySection } from './StudyGuidesGallerySection';

interface HomeViewProps {
  onNavigateSubject: (subjectId: SubjectId) => void;
  onOpenGym: () => void;
}

const AUTOPLAY_INTERVAL_MS = 4500;

export function HomeView({ onNavigateSubject, onOpenGym }: HomeViewProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const totalSlides = HERO_SLIDES.length;
  const currentSlideData = HERO_SLIDES[activeSlide];
  const isCurrentVideo = Boolean(currentSlideData?.video && !failedImages[currentSlideData.id]);

  // Play active video from the beginning and pause inactive ones
  useEffect(() => {
    setVideoProgress(0);
    HERO_SLIDES.forEach((slide, index) => {
      const videoEl = videoRefs.current[slide.id];
      if (!videoEl) return;
      if (index === activeSlide) {
        videoEl.currentTime = 0;
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay fallback handled silently
          });
        }
      } else {
        videoEl.pause();
      }
    });
  }, [activeSlide]);

  // Keep muted state synced across video elements
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const videoEl = videoRefs.current[slide.id];
      if (videoEl) {
        videoEl.muted = isVideoMuted;
      }
    });
  }, [isVideoMuted]);

  // Fallback timer for image slides (video slides advance automatically via onEnded)
  useEffect(() => {
    if (isCurrentVideo) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeSlide, totalSlides, isCurrentVideo]);

  useEffect(() => {
    if (!selectedPost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPost]);

  const goPrev = () => setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  const goNext = () => setActiveSlide((prev) => (prev + 1) % totalSlides);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="animate-subtle-fade">
      {/* 1. Full-Width Minimalist Hero Carousel */}
      <section
        aria-label="Materias destacadas"
        className="w-full border-b border-[#F0F0F0] dark:border-[#222226] bg-[#FAFAFA] dark:bg-[#0D0D10] transition-colors duration-200"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
          <div className="relative overflow-hidden rounded-[24px] border border-[#EBEBEF] dark:border-white/[0.08] bg-[#141416] aspect-[16/9] w-full shadow-[0_24px_60px_-24px_rgba(0,0,0,0.22)] dark:shadow-[0_24px_64px_-20px_rgba(0,0,0,0.75)]">
            {HERO_SLIDES.map((slide, index) => {
              const isCurrent = index === activeSlide;
              const isFallback = failedImages[slide.id];
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 transition-all duration-1000 ease-out ${
                    isCurrent
                      ? 'opacity-100 translate-y-0 z-10'
                      : 'opacity-0 translate-y-2 z-0 pointer-events-none'
                  }`}
                >
                  {!isFallback && slide.video ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[slide.id] = el;
                      }}
                      src={slide.video}
                      aria-label={slide.imageAlt}
                      autoPlay={isCurrent}
                      muted={isVideoMuted}
                      playsInline
                      preload="auto"
                      onError={() => markImageFailed(slide.id)}
                      onTimeUpdate={(e) => {
                        if (!isCurrent) return;
                        const v = e.currentTarget;
                        if (v.duration && Number.isFinite(v.duration)) {
                          setVideoProgress(Math.min(1, v.currentTime / v.duration));
                        }
                      }}
                      onEnded={() => {
                        if (isCurrent) {
                          goNext();
                        }
                      }}
                      className="w-full h-full object-cover object-center bg-[#0B0E11]"
                    />
                  ) : !isFallback && slide.image ? (
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(slide.id)}
                      className={`w-full h-full object-cover object-center ${
                        isCurrent ? 'animate-hero-float' : 'scale-[1.03]'
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#F5F5F7] via-[#FFFFFF] to-[#EAECEF] flex items-center justify-end pr-16">
                      <BookOpen className="w-28 h-28 text-[#D2D2D7]" strokeWidth={1} />
                    </div>
                  )}

                  {slide.isArtworkBanner ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none"
                      />
                      <div className="absolute bottom-4 right-36 sm:bottom-5 sm:right-42 z-20">
                        <button
                          type="button"
                          onClick={() => onNavigateSubject(slide.subjectId)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white/92 backdrop-blur-md text-[#1D1D1F] text-[12px] sm:text-[13px] font-medium hover:bg-white transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        >
                          {slide.ctaLabel}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/82 to-white/20 sm:via-white/75 sm:to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-white/75 via-transparent to-transparent sm:hidden"
                      />

                      <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-10 lg:p-14 max-w-2xl">
                        <div className="pt-1 sm:pt-3">
                          <p className="text-[11px] sm:text-[13px] font-medium text-[#6E6E73] tracking-[0.01em] mb-1.5 sm:mb-3">
                            {slide.eyebrow} · Programa actualizado
                          </p>
                          <h1 className="text-[20px] sm:text-[36px] lg:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#1D1D1F] mb-2 sm:mb-4">
                            {slide.title}
                          </h1>
                          <p className="hidden sm:block text-[15px] lg:text-[16px] leading-[1.55] text-[#515154] max-w-lg">
                            {slide.subtitle}
                          </p>
                        </div>

                        <div className="pb-8 sm:pb-6 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onNavigateSubject(slide.subjectId)}
                            className="inline-flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-[#1D1D1F] text-white text-[12px] sm:text-[14px] font-medium hover:bg-[#333336] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/40"
                          >
                            {slide.ctaLabel}
                            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}

            {/* Bottom Carousel Controls */}
            <div className="absolute bottom-4 left-5 right-5 sm:bottom-5 sm:left-8 sm:right-8 z-20 flex items-center justify-between gap-4 pointer-events-none">
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md pointer-events-auto"
                role="tablist"
                aria-label="Seleccionar diapositiva"
              >
                {HERO_SLIDES.map((slide, index) => {
                  const isCurrent = index === activeSlide;
                  const slideUsesVideo = Boolean(slide.video && !failedImages[slide.id]);
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Ver ${slide.eyebrow}`}
                      onClick={() => setActiveSlide(index)}
                      className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                        isCurrent
                          ? 'w-9 bg-[#1D1D1F]/20'
                          : 'w-2 bg-[#1D1D1F]/30 hover:bg-[#1D1D1F]/55'
                      }`}
                    >
                      {isCurrent &&
                        (slideUsesVideo ? (
                          <span
                            style={{ transform: `scaleX(${videoProgress})` }}
                            className="absolute inset-0 origin-left bg-[#1D1D1F] rounded-full transition-transform duration-150 ease-linear"
                          />
                        ) : (
                          <span
                            key={`progress-${activeSlide}`}
                            className="absolute inset-0 bg-[#1D1D1F] rounded-full animate-slide-progress"
                          />
                        ))}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 pointer-events-auto">
                {isCurrentVideo && (
                  <button
                    type="button"
                    onClick={() => setIsVideoMuted((prev) => !prev)}
                    aria-label={isVideoMuted ? 'Activar sonido del video' : 'Silenciar video'}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/92 backdrop-blur-md border border-[#E5E5EA] text-[#1D1D1F] inline-flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-xs"
                  >
                    {isVideoMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Anterior video"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/92 backdrop-blur-md border border-[#E5E5EA] text-[#1D1D1F] inline-flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente video"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/92 backdrop-blur-md border border-[#E5E5EA] text-[#1D1D1F] inline-flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Apple HomeView-Style Interactive 3D Subjects Showcase */}
      <div id="vitrine-materias" className="scroll-mt-12">
        <InteractiveSubjectsShowcase onNavigateSubject={onNavigateSubject} />
      </div>

      {/* 2.5. Live Top 3 Gym Ranking Widget */}
      <div id="ranking-gym" className="scroll-mt-12">
        <HomeTopRankingWidget onOpenGym={onOpenGym} />
      </div>

      {/* 2.75. Study Guides Gallery ("Apuntes") */}
      <StudyGuidesGallerySection />

      {/* 2.9. Editorial Interactive Timeline ("Historia de la Medicina") */}
      <MedicineTimeline />

      {/* 3. Actualidad en Salud (Argentina 2026 News Carousel) */}
      <div id="noticias-salud" className="scroll-mt-12">
        <ArgentinaHealthNewsSection />
      </div>

      {/* 4. Instagram Feed Grid Section */}
      <section
        id="instagram-homeo"
        className="scroll-mt-12 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
              {SITE_CONFIG.instagramHandle}
            </p>
            <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]">
              Últimos posts en Instagram
            </h2>
          </div>

          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#6E6E73] dark:hover:text-[#A1A1A6] transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4" />
            Seguir cuenta
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INSTAGRAM_POSTS.map((post) => {
            const isFallback = failedImages[post.id];
            return (
              <article
                key={post.id}
                className="group rounded-2xl border border-[#F0F0F0] dark:border-[#242429] bg-white dark:bg-[#141416] overflow-hidden hover:border-[#D2D2D7] dark:hover:border-[#3A3A40] transition-all duration-200 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D1D1F]/25 dark:focus-visible:ring-white/30"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#F5F5F7] dark:bg-[#1C1C1E]">
                    {!isFallback ? (
                      <img
                        src={post.image}
                        alt={post.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(post.id)}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FAFAFA] dark:bg-[#1C1C1E]">
                        <Instagram className="w-8 h-8 text-[#AEAEB2] mb-2" />
                        <span className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">{post.subject}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-[12px] text-[#6E6E73] dark:text-[#8E8E93] mb-2">
                        <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">{post.subject}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.date}</span>
                      </div>
                      <p className="text-[14px] leading-[1.55] text-[#424245] dark:text-[#D1D1D6]">
                        {post.caption}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:translate-x-0.5 transition-transform">
                      Leer resumen
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Subtle Printed Apostillas Banner */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">
        <div className="rounded-[24px] border border-[#F0F0F0] dark:border-[#242429] bg-[#FAFAFA] dark:bg-[#141416] px-7 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 transition-colors duration-200">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
              {SITE_CONFIG.apostillaLocation}
            </p>
            <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
              Apostillas impresas para estudiar sin pantallas.
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6]">
              Ediciones encuadernadas con esquemas limpios, cuadros comparativos y resúmenes completos de cada unidad. Consultá disponibilidad y horarios de entrega en la facultad.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] text-[14px] font-medium hover:bg-[#333336] dark:hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              Pedir por WhatsApp
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-[#1C1C1E] border border-[#E5E5EA] dark:border-[#2E2E34] text-[#1D1D1F] dark:text-[#F5F5F7] text-[14px] font-medium hover:bg-[#F5F5F7] dark:hover:bg-[#26262B] transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4" />
              Ver en Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Instagram Post Reader Modal */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ig-modal-title"
          onClick={() => setSelectedPost(null)}
          className="fixed inset-0 z-50 bg-black/35 dark:bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white dark:bg-[#161618] rounded-[24px] border border-[#F0F0F0] dark:border-[#28282D] overflow-hidden shadow-xl animate-subtle-fade max-h-[90vh] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#F0F0F0] dark:border-[#26262B]">
              <div className="flex items-center gap-2 text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">
                <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">{SITE_CONFIG.instagramHandle}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.subject}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.date}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Cerrar publicación"
                className="w-8 h-8 rounded-full hover:bg-[#F5F5F7] dark:hover:bg-white/[0.08] inline-flex items-center justify-center text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 items-start">
                <div className="sm:col-span-2 aspect-square rounded-2xl overflow-hidden bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-[#F0F0F0] dark:border-[#26262B]">
                  <img
                    src={selectedPost.image}
                    alt={selectedPost.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-3 space-y-3">
                  <h3
                    id="ig-modal-title"
                    className="text-[19px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug"
                  >
                    {selectedPost.caption}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#515154] dark:text-[#D1D1D6]">
                    {selectedPost.summary}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F0F0F0] dark:border-[#26262B]">
                <p className="text-[12px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6] mb-3">
                  Puntos clave del post
                </p>
                <ul className="space-y-2.5">
                  {selectedPost.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#1D1D1F] dark:text-[#E5E5EA]"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1D1D1F]/40 dark:bg-white/40 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#F0F0F0] dark:border-[#26262B] bg-[#FAFAFA] dark:bg-[#111114] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="px-4 py-2 rounded-full text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors cursor-pointer"
              >
                Cerrar
              </button>
              <a
                href={selectedPost.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] text-[13px] font-medium hover:bg-[#333336] dark:hover:bg-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                Abrir en Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
