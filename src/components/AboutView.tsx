import { ArrowUpRight, BookOpen } from 'lucide-react';
import {
  ABOUT_LINKS,
  AboutLinkId,
  SITE_CONFIG,
} from '../data/subjectsData';

function AboutCardIcon({ id }: { id: AboutLinkId }) {
  if (id === 'whatsapp') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-9 text-[#16A34A] dark:text-[#34D399]"
        aria-hidden="true"
      >
        <path
          d="M12.02 3C7.05 3 3.02 7.03 3.02 12C3.02 13.72 3.51 15.32 4.35 16.69L3 21L7.45 19.68C8.78 20.46 10.35 20.92 12.02 20.92C16.99 20.92 21.02 16.89 21.02 11.92C21.02 6.99 16.99 3 12.02 3Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.45 8.85C9.24 8.38 9.03 8.37 8.83 8.36C8.67 8.35 8.48 8.35 8.29 8.35C8.1 8.35 7.79 8.42 7.53 8.71C7.27 8.99 6.53 9.69 6.53 11.1C6.53 12.51 7.56 13.87 7.7 14.06C7.85 14.25 9.69 17.24 12.61 18.39C15.04 19.35 15.53 19.16 16.06 19.11C16.59 19.06 17.77 18.41 18.01 17.74C18.25 17.07 18.25 16.5 18.18 16.38C18.11 16.26 17.92 16.19 17.63 16.05C17.34 15.9 15.93 15.21 15.67 15.11C15.41 15.02 15.22 14.97 15.03 15.26C14.84 15.55 14.29 16.19 14.12 16.38C13.95 16.57 13.79 16.6 13.5 16.45C13.21 16.31 12.28 16 11.18 15.02C10.32 14.26 9.74 13.31 9.57 13.02C9.4 12.73 9.55 12.58 9.7 12.43C9.83 12.3 9.99 12.09 10.13 11.92C10.27 11.75 10.32 11.63 10.42 11.44C10.52 11.25 10.47 11.08 10.39 10.94C10.32 10.79 9.77 9.4 9.45 8.85Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (id === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-9 text-[#E1306C] dark:text-[#F472B6]"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5.2"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <circle
          cx="12"
          cy="12"
          r="4.2"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
      </svg>
    );
  }

  if (id === 'discord') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-9 text-[#5865F2] dark:text-[#818CF8]"
        aria-hidden="true"
      >
        <path
          d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4C14.82 4.32 14.6 4.77 14.45 5.12C12.86 4.88 11.14 4.88 9.55 5.12C9.4 4.77 9.18 4.32 9 4C7.5 4.26 6.06 4.71 4.73 5.33C2.03 9.39 1.3 13.34 1.66 17.24C3.44 18.56 5.17 19.36 6.87 19.89C7.29 19.32 7.66 18.71 7.98 18.06C7.37 17.83 6.79 17.55 6.24 17.22C6.39 17.11 6.53 16.99 6.67 16.87C10.02 18.44 13.98 18.44 17.33 16.87C17.47 16.99 17.61 17.11 17.76 17.22C17.21 17.55 16.63 17.83 16.02 18.06C16.34 18.71 16.71 19.32 17.13 19.89C18.83 19.36 20.56 18.56 22.34 17.24C22.77 12.71 21.6 8.8 19.27 5.33ZM8.68 14.81C7.66 14.81 6.82 13.86 6.82 12.7C6.82 11.54 7.64 10.59 8.68 10.59C9.72 10.59 10.56 11.54 10.54 12.7C10.54 13.86 9.72 14.81 8.68 14.81ZM15.32 14.81C14.3 14.81 13.46 13.86 13.46 12.7C13.46 11.54 14.28 10.59 15.32 10.59C16.36 10.59 17.2 11.54 17.18 12.7C17.18 13.86 16.36 14.81 15.32 14.81Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <BookOpen
      className="w-9 h-9 text-[#0E4D3A] dark:text-[#2EB68B]"
      strokeWidth={1.7}
      aria-hidden="true"
    />
  );
}

export function AboutView() {
  return (
    <section className="w-full bg-white dark:bg-[#0A0A0C] transition-colors duration-200 animate-subtle-fade">
      <div className="max-w-[920px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-20 sm:pb-28">
        {/* 1. Centered Apple Support-style Hero Header */}
        <header className="text-center max-w-xl mx-auto">
          {/* Circular h. Brand Emblem */}
          <div className="mx-auto w-[76px] h-[76px] sm:w-[84px] sm:h-[84px] rounded-full bg-[#0E4D3A] dark:bg-[#155E47] ring-1 ring-black/[0.06] dark:ring-white/[0.12] shadow-[0_18px_38px_-18px_rgba(14,77,58,0.55)] flex items-center justify-center">
            <svg
              viewBox="0 0 326 314"
              className="h-9 sm:h-10 w-auto translate-x-[1px]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M0 12L60 0V124C71 104 99 91 133 91C180 91 210 124 210 186V310H155V186C155 150 137 131 111 131C82 131 60 148 60 176V310H5L0 12Z"
                fill="#FFFFFF"
              />
              <circle cx="291" cy="279" r="33" fill="#D5A65E" />
            </svg>
          </div>

          <h1 className="mt-6 text-[38px] sm:text-[50px] font-semibold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.08]">
            Sobre {SITE_CONFIG.brandName}
          </h1>

          <p className="mt-3.5 text-[16px] sm:text-[18px] text-[#6E6E73] dark:text-[#A1A1A6] leading-[1.5]">
            ¿Necesitás ayuda o querés sumarte? Empezá acá.
          </p>
        </header>

        {/* 2. Clean 2x2 Rounded Cards Grid (matching Apple Support cards) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {ABOUT_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col items-center text-center rounded-[24px] bg-[#F5F5F7] dark:bg-[#151518] border border-black/[0.03] dark:border-white/[0.07] px-7 py-10 sm:px-9 sm:py-11 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:bg-[#EFEFF2] dark:hover:bg-[#1B1B20] hover:shadow-[0_22px_44px_-28px_rgba(0,0,0,0.16)] dark:hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A]/35 dark:focus-visible:ring-[#2EB68B]/45"
            >
              {/* Subtle top-right external indicator on hover */}
              <ArrowUpRight
                className="w-4 h-4 text-[#86868B] opacity-0 -translate-x-0.5 translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 absolute top-5 right-5"
                strokeWidth={1.75}
                aria-hidden="true"
              />

              {/* Centered Icon */}
              <div className="mb-4 transition-transform duration-200 group-hover:scale-105">
                <AboutCardIcon id={item.id} />
              </div>

              {/* Card Title */}
              <h2 className="text-[19px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#0E4D3A] dark:text-[#34D399] group-hover:underline underline-offset-4 decoration-[#0E4D3A]/40 dark:decoration-[#34D399]/45">
                {item.title}
              </h2>

              {/* Muted Spanish Description */}
              <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.55] text-[#6E6E73] dark:text-[#A1A1A6] max-w-[290px]">
                {item.description}
              </p>
            </a>
          ))}
        </div>

        {/* 3. Discreet Bibliographic & Academic Note */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-[#F0F0F2] dark:border-[#1E1E24] max-w-xl mx-auto text-center">
          <p className="text-[12.5px] sm:text-[13px] leading-[1.65] text-[#86868B] dark:text-[#8E8E93]">
            Todos nuestros temas están elaborados y actualizados a partir de{' '}
            <span className="text-[#515154] dark:text-[#C7C7CC]">
              Guyton 2026 (15.ª edición)
            </span>
            , la nueva edición de{' '}
            <span className="text-[#515154] dark:text-[#C7C7CC]">
              Abbas de Inmunología
            </span>{' '}
            y{' '}
            <span className="text-[#515154] dark:text-[#C7C7CC]">
              Harper de Bioquímica
            </span>
            . Nuestros apuntes y contenidos están orientados y pensados
            especialmente para estudiantes de la{' '}
            <span className="text-[#515154] dark:text-[#C7C7CC]">
              Facultad Barceló · La Rioja
            </span>
            .
          </p>
          <p className="mt-3 text-[12.5px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
            Atenciosamente,{' '}
            <span className="text-[#0E4D3A] dark:text-[#34D399]">
              By Homeo
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
