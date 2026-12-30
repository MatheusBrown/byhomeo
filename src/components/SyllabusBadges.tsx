import { Star } from 'lucide-react';
import { EraLabel, TagType } from '../data/subjectsData';

const TAG_STYLES: Record<TagType, string> = {
  'UNIDAD 01': 'bg-[#FEF3C7] text-[#854D0E] dark:bg-[#F59E0B]/18 dark:text-[#FCD34D]',
  'UNIDAD 02': 'bg-[#FEF3C7] text-[#854D0E] dark:bg-[#F59E0B]/18 dark:text-[#FCD34D]',
  'UNIDAD 03': 'bg-[#FFEDD5] text-[#9A3412] dark:bg-[#F97316]/18 dark:text-[#FDBA74]',
  'TEMA 01': 'bg-[#DCFCE7] text-[#166534] dark:bg-[#22C55E]/18 dark:text-[#86EFAC]',
  'TEMA 02': 'bg-[#DBEAFE] text-[#1E40AF] dark:bg-[#3B82F6]/20 dark:text-[#93C5FD]',
  'TEMA 03': 'bg-[#F3E8FF] text-[#6B21A8] dark:bg-[#A855F7]/20 dark:text-[#D8B4FE]',
  '1° ERA': 'bg-[#F3E8FF] text-[#6B21A8] dark:bg-[#A855F7]/20 dark:text-[#D8B4FE]',
  '2° ERA': 'bg-[#DBEAFE] text-[#1E40AF] dark:bg-[#3B82F6]/20 dark:text-[#93C5FD]',
  '3° ERA': 'bg-[#DCFCE7] text-[#166534] dark:bg-[#22C55E]/18 dark:text-[#86EFAC]',
  PATOLOGÍAS: 'bg-[#FEF3C7] text-[#854D0E] dark:bg-[#F59E0B]/18 dark:text-[#FCD34D]',
};

export function TagBadge({ tag }: { tag: TagType }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 ${TAG_STYLES[tag]}`}
    >
      {tag}
    </span>
  );
}

export function EraBadge({ era }: { era: EraLabel }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#F5F5F7] dark:bg-[#26262B] text-[#515154] dark:text-[#D1D1D6] text-[11px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 tabular-nums">
      {era}
    </span>
  );
}

export function DifficultyStars({ level }: { level: number }) {
  const clamped = Math.max(1, Math.min(5, level));
  return (
    <div
      className="inline-flex items-center gap-0.5 shrink-0"
      aria-label={`Dificultad ${clamped} de 5 estrellas`}
      title={`Dificultad ${clamped} de 5`}
    >
      {[1, 2, 3, 4, 5].map((index) => {
        const filled = index <= clamped;
        return (
          <Star
            key={index}
            className={`w-3.5 h-3.5 ${
              filled
                ? 'fill-[#F59E0B] text-[#F59E0B]'
                : 'fill-[#EFEFF4] text-[#E5E5EA] dark:fill-[#26262B] dark:text-[#3A3A40]'
            }`}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}
