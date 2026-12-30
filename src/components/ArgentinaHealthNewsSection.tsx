import { ArrowUpRight, ChevronLeft, ChevronRight, Newspaper, Pause, Play } from 'lucide-react';
import { TouchEvent, useEffect, useRef, useState } from 'react';
import { ARGENTINA_HEALTH_NEWS } from '../data/subjectsData';

export function ArgentinaHealthNewsSection() {
  const items = ARGENTINA_HEALTH_NEWS;
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, total]);

  useEffect(() => {
    const container = galleryRef.current;
    const activeCard = cardRefs.current[activeIndex];
    if (!container || !activeCard) return;

    const targetLeft =
      activeCard.offsetLeft - (container.clientWidth - activeCard.clientWidth) / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeIndex]);

  if (total === 0) return null;

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const scrollGalleryBy = (direction: -1 | 1) => {
    const container = galleryRef.current;
    if (!container) return;
    const step = Math.min(container.clientWidth * 0.72, 460);
    container.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const markFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const renderSlideImage = (id: string, imageUrl: string, title: string, active: boolean) => {
    if (failedImages[id]) {
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#1D1D1F] via-[#2C2C2E] to-[#111113] flex items-center justify-center">
          <Newspaper className="w-16 h-16 text-white/25" strokeWidth={1.2} />
        </div>
      );
    }

    return (
      <img
        src={imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => markFailed(id)}
        className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
          active ? 'scale-100' : 'scale-[1.03]'
        }`}
      />
    );
  };

  const activeItem = items[activeIndex];
  const prevItem = items[prevIndex];
  const nextItem = items[nextIndex];

  return (
    <section
      aria-label="Actualidad en Salud de Argentina"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full bg-white dark:bg-[#0A0A0C] py-16 sm:py-22 border-b border-[#F0F0F0] dark:border-[#222226] overflow-hidden transition-colors duration-200"
    >
      {/* Centered Apple-style Heading */}
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center mb-10 sm:mb-12">
        <h2 className="text-[34px] sm:text-[48px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#1D1D1F] dark:text-[#F5F5F7]">
          Actualidad en Salud.
        </h2>
        <p className="mt-2.5 text-[15px] sm:text-[17px] text-[#6E6E73] dark:text-[#A1A1A6]">
          Ministerio de Salud de la Nación · Noticias destacadas 2026
        </p>
      </div>

      {/* Row 1: Apple TV+ Style Full-Width Peeking Feature Carousel */}
      <div
        className="relative w-full"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex items-stretch justify-center gap-3.5 sm:gap-4 px-4 sm:px-6 lg:px-0">
          {/* Left Peeking Card (Desktop) */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Noticia anterior: ${prevItem.title}`}
            className="hidden lg:block relative w-[14%] xl:w-[16%] shrink-0 rounded-r-[20px] overflow-hidden bg-[#1D1D1F] opacity-40 hover:opacity-65 transition-opacity duration-300 cursor-pointer text-left"
          >
            {renderSlideImage(prevItem.id, prevItem.imageUrl, prevItem.title, false)}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15"
            />
            <span className="absolute top-5 right-5 text-[14px] font-semibold tracking-[-0.01em] text-white/90">
              {prevItem.source}
            </span>
          </button>

          {/* Center Main Active Feature Card */}
          <article className="relative w-full lg:w-[68%] xl:w-[64%] max-w-[1060px] shrink-0 rounded-[20px] overflow-hidden bg-[#141416] aspect-[16/10] sm:aspect-[16/9] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.28)]">
            <div key={activeItem.id} className="w-full h-full animate-subtle-fade">
              {renderSlideImage(activeItem.id, activeItem.imageUrl, activeItem.title, true)}
            </div>

            {/* Dark Editorial Scrim for Contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/38 to-black/15"
            />

            {/* Top Metadata & Source Wordmark */}
            <div className="absolute top-5 left-5 right-5 sm:top-7 sm:left-8 sm:right-8 flex items-center justify-between gap-4">
              <span className="text-[12px] sm:text-[13px] font-medium text-white/80 tracking-[0.01em] tabular-nums">
                {activeItem.date} · Argentina
              </span>
              <span className="text-[15px] sm:text-[18px] font-semibold tracking-[-0.02em] text-white">
                {activeItem.source}
              </span>
            </div>

            {/* Bottom Content Overlay (Apple TV+ CTA + Inline Category & Summary) */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
              <h3 className="text-[20px] sm:text-[28px] lg:text-[34px] font-semibold tracking-[-0.025em] leading-[1.12] text-white max-w-2xl mb-4">
                {activeItem.title}
              </h3>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5">
                <a
                  href={activeItem.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#1D1D1F] text-[13px] sm:text-[14px] font-semibold hover:bg-[#F5F5F7] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  Leer noticia
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <p className="text-[13px] sm:text-[15px] leading-[1.45] text-white/90 line-clamp-2">
                  <span className="font-semibold text-white">
                    {activeItem.category ?? activeItem.source}
                  </span>
                  <span aria-hidden="true" className="mx-1.5 text-white/60">
                    •
                  </span>
                  {activeItem.subtitle}
                </p>
              </div>
            </div>

            {/* Left/Right Navigation Arrows inside Feature Card */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Noticia anterior"
              className="absolute left-3.5 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Siguiente noticia"
              className="absolute right-3.5 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </article>

          {/* Right Peeking Card (Desktop) */}
          <button
            type="button"
            onClick={goNext}
            aria-label={`Siguiente noticia: ${nextItem.title}`}
            className="hidden lg:block relative w-[14%] xl:w-[16%] shrink-0 rounded-l-[20px] overflow-hidden bg-[#1D1D1F] opacity-40 hover:opacity-65 transition-opacity duration-300 cursor-pointer text-left"
          >
            {renderSlideImage(nextItem.id, nextItem.imageUrl, nextItem.title, false)}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15"
            />
            <span className="absolute top-5 left-5 text-[14px] font-semibold tracking-[-0.01em] text-white/90">
              {nextItem.source}
            </span>
          </button>
        </div>
      </div>

      {/* Row 2: Full-Bleed Continuous Horizontal Gallery Strip (Apple Fitness+ / Arcade / Music style) */}
      <div className="relative w-full mt-4 sm:mt-5 group/gallery">
        <div
          ref={galleryRef}
          role="tablist"
          aria-label="Galería de noticias del Ministerio de Salud 2026"
          className="flex gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8 py-1.5 snap-x snap-mandatory scroll-smooth"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`group relative shrink-0 w-[285px] sm:w-[355px] lg:w-[410px] snap-center rounded-[14px] overflow-hidden aspect-[16/9] bg-[#141416] text-left transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] dark:focus-visible:ring-white/60 ${
                  isActive
                    ? 'ring-2 ring-[#1D1D1F] dark:ring-[#F5F5F7] ring-offset-2 dark:ring-offset-[#0A0A0C] opacity-100 shadow-md'
                    : 'opacity-85 hover:opacity-100'
                }`}
              >
                {renderSlideImage(item.id, item.imageUrl, item.title, isActive)}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/28 to-black/15"
                />

                {/* Top-Right Source Label (Apple Fitness+ / Arcade / Music corner placement) */}
                <span className="absolute top-3 right-3.5 text-[12px] sm:text-[13px] font-semibold tracking-[-0.015em] text-white/95">
                  {item.source}
                </span>

                {/* Bottom Row: Title Left + Clean White Pill CTA Right */}
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[13px] sm:text-[14px] font-semibold text-white leading-snug line-clamp-2">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-white/75 mt-0.5 tabular-nums">
                      {item.category ? `${item.category} · ` : ''}
                      {item.date}
                    </p>
                  </div>

                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Leer noticia: ${item.title}`}
                    className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-white text-[#1D1D1F] text-[12px] font-semibold hover:bg-[#F5F5F7] transition-colors whitespace-nowrap shrink-0 shadow-sm"
                  >
                    Leer
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating Gallery Left/Right Scroll Arrows (Desktop Hover) */}
        <button
          type="button"
          onClick={() => scrollGalleryBy(-1)}
          aria-label="Desplazar galería a la izquierda"
          className="hidden md:inline-flex items-center justify-center absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-[#1C1C1E]/90 hover:bg-white dark:hover:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-md border border-[#E5E5E7] dark:border-white/10 opacity-0 group-hover/gallery:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollGalleryBy(1)}
          aria-label="Desplazar galería a la derecha"
          className="hidden md:inline-flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-[#1C1C1E]/90 hover:bg-white dark:hover:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-md border border-[#E5E5E7] dark:border-white/10 opacity-0 group-hover/gallery:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Apple-Style Pagination Dots & Auto-Play Control */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-5 flex items-center justify-center relative">
        <div className="flex items-center gap-2" aria-label="Indicadores de noticias">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Ver noticia ${idx + 1}: ${item.title}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-6 bg-[#1D1D1F] dark:bg-[#F5F5F7]'
                    : 'w-2 bg-[#D2D2D7] dark:bg-[#3A3A3C] hover:bg-[#86868B] dark:hover:bg-[#636366]'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsAutoPlaying((prev) => !prev)}
          aria-label={isAutoPlaying ? 'Pausar galería automática' : 'Reproducir galería automática'}
          title={isAutoPlaying ? 'Pausar galería' : 'Reproducir galería'}
          className="absolute right-5 sm:right-8 w-8 h-8 rounded-full bg-[#F5F5F7] dark:bg-[#1C1C1E] hover:bg-[#E8E8ED] dark:hover:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          {isAutoPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5 translate-x-[0.5px]" />
          )}
        </button>
      </div>
    </section>
  );
}
