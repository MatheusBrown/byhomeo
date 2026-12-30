import { CheckCircle2, ChevronRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  EraLabel,
  SubjectData,
  SyllabusRow,
  SyllabusTopicRow,
} from '../data/subjectsData';
import { DifficultyStars, EraBadge, TagBadge } from './SyllabusBadges';

export interface TopicProgress {
  bestMcPercent?: number;
  oralCompleted?: boolean;
}

interface SubjectSyllabusViewProps {
  subject: SubjectData;
  initialEra?: 'ALL' | EraLabel;
  progressMap: Record<string, TopicProgress>;
  onSelectTopic: (topic: SyllabusTopicRow) => void;
}

export function SubjectSyllabusView({
  subject,
  initialEra = 'ALL',
  progressMap,
  onSelectTopic,
}: SubjectSyllabusViewProps) {
  const [selectedEra, setSelectedEra] = useState<'ALL' | EraLabel>(initialEra);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedEra(initialEra);
  }, [initialEra, subject.id]);

  const availableEras = useMemo(() => {
    const eraSet = new Set<EraLabel>();
    subject.rows.forEach((row) => {
      if (row.kind === 'topic') {
        eraSet.add(row.era);
      }
    });
    return (['ERA 1', 'ERA 2', 'ERA 3'] as EraLabel[]).filter((era) =>
      eraSet.has(era)
    );
  }, [subject.rows]);

  const totalTopics = useMemo(
    () => subject.rows.filter((r) => r.kind === 'topic').length,
    [subject.rows]
  );

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const matchesTopic = (row: SyllabusTopicRow) => {
      const eraOk = selectedEra === 'ALL' || row.era === selectedEra;
      if (!eraOk) return false;
      if (!normalized) return true;
      return (
        row.title.toLowerCase().includes(normalized) ||
        row.reference.toLowerCase().includes(normalized) ||
        row.tag.toLowerCase().includes(normalized)
      );
    };

    const result: SyllabusRow[] = [];
    for (let i = 0; i < subject.rows.length; i++) {
      const row = subject.rows[i];
      if (row.kind === 'unit') {
        // Only include a unit divider if at least one topic beneath it matches the active filter
        let hasMatchingChild = false;
        for (let j = i + 1; j < subject.rows.length; j++) {
          const next = subject.rows[j];
          if (next.kind === 'unit') break;
          if (matchesTopic(next)) {
            hasMatchingChild = true;
            break;
          }
        }
        if (hasMatchingChild) {
          result.push(row);
        }
      } else if (matchesTopic(row)) {
        result.push(row);
      }
    }
    return result;
  }, [subject.rows, selectedEra, query]);

  const visibleTopicCount = filteredRows.filter((r) => r.kind === 'topic').length;

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-subtle-fade">
      {/* Subject Header */}
      <div className="mb-10">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#6E6E73] mb-2">
          <span>Cronograma</span>
          <span aria-hidden="true">·</span>
          <span>{subject.bibliography}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{totalTopics} temas</span>
        </div>
        <h1 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
          {subject.name}
        </h1>
        <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6] max-w-2xl">
          {subject.shortDescription}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div
          role="group"
          aria-label="Filtrar por ERA"
          className="inline-flex items-center p-1 rounded-xl bg-[#F5F5F7] dark:bg-[#1C1C1E] self-start"
        >
          <button
            type="button"
            onClick={() => setSelectedEra('ALL')}
            className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              selectedEra === 'ALL'
                ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-2xs'
                : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]'
            }`}
          >
            Todas
          </button>
          {availableEras.map((era) => (
            <button
              key={era}
              type="button"
              onClick={() => setSelectedEra(era)}
              className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                selectedEra === era
                  ? 'bg-white dark:bg-[#2C2C2E] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-2xs'
                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]'
              }`}
            >
              {era}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="w-4 h-4 text-[#86868B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar tema o capítulo..."
            aria-label="Buscar tema o capítulo"
            className="w-full pl-10 pr-9 py-2 rounded-xl bg-[#FAFAFA] dark:bg-[#161618] border border-[#EBEBEF] dark:border-[#2A2A30] text-[14px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none focus:bg-white dark:focus:bg-[#1C1C1E] focus:border-[#1D1D1F]/35 dark:focus:border-white/30 transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Apple-Style Clean Syllabus Table */}
      <div className="rounded-[20px] border border-[#F0F0F0] dark:border-[#242429] bg-white dark:bg-[#141416] overflow-hidden">
        {visibleTopicCount === 0 ? (
          <div className="py-16 px-6 text-center">
            <p className="text-[15px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
              No encontramos temas para ese filtro.
            </p>
            <p className="text-[14px] text-[#6E6E73] dark:text-[#A1A1A6] mt-1">
              Probá limpiando la búsqueda o cambiando la ERA seleccionada.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedEra('ALL');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#F5F5F7] dark:bg-[#26262B] text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-[#EBEBEF] dark:hover:bg-[#323238] transition-colors cursor-pointer"
            >
              Mostrar todos los temas
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Table (md+) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#F0F0F0] dark:border-[#242429] bg-[#FAFAFA]/70 dark:bg-[#1A1A1E]">
                    <th className="py-3.5 pl-6 pr-4 text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] w-[42%]">
                      Tema
                    </th>
                    <th className="py-3.5 px-4 text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] w-[14%]">
                      Etiqueta
                    </th>
                    <th className="py-3.5 px-4 text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] w-[10%]">
                      ERA
                    </th>
                    <th className="py-3.5 px-4 text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] w-[15%]">
                      Dificultad
                    </th>
                    <th className="py-3.5 pl-4 pr-6 text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] w-[19%]">
                      Referencia
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F0F0] dark:divide-[#222227]">
                  {filteredRows.map((row) => {
                    if (row.kind === 'unit') {
                      return (
                        <tr
                          key={row.id}
                          className="bg-[#FAFAFA] dark:bg-[#1A1A1E] select-none"
                        >
                          <td className="py-3.5 pl-6 pr-4">
                            <div className="flex items-center gap-3">
                              <span className="text-[17px] leading-none" aria-hidden="true">
                                {row.emoji}
                              </span>
                              <span className="text-[13px] font-semibold tracking-[0.04em] text-[#515154] dark:text-[#D1D1D6]">
                                {row.title}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <TagBadge tag={row.tag} />
                          </td>
                          <td className="py-3.5 px-4">
                            <EraBadge era={row.era} />
                          </td>
                          <td className="py-3.5 px-4">
                            <DifficultyStars level={row.difficulty} />
                          </td>
                          <td className="py-3.5 pl-4 pr-6">
                            <span className="font-[var(--font-mono)] text-[12px] text-[#86868B] whitespace-nowrap">
                              {row.reference}
                            </span>
                          </td>
                        </tr>
                      );
                    }

                    const prog = progressMap[row.id];
                    const hasPractice =
                      prog?.bestMcPercent !== undefined || prog?.oralCompleted;

                    return (
                      <tr
                        key={row.id}
                        tabIndex={0}
                        role="button"
                        aria-label={`Abrir tema ${row.title}`}
                        onClick={() => onSelectTopic(row)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectTopic(row);
                          }
                        }}
                        className="group hover:bg-[#FAFAFA] dark:hover:bg-white/[0.04] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:bg-[#F5F5F7] dark:focus-visible:bg-white/[0.06]"
                      >
                        <td className="py-4 pl-6 pr-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className="text-[18px] leading-none shrink-0"
                                aria-hidden="true"
                              >
                                {row.emoji}
                              </span>
                              <span className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-[-0.01em] truncate">
                                {row.title}
                              </span>
                              {hasPractice && (
                                <CheckCircle2
                                  className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80] shrink-0"
                                  aria-label="Tema practicado"
                                />
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <TagBadge tag={row.tag} />
                        </td>
                        <td className="py-4 px-4">
                          <EraBadge era={row.era} />
                        </td>
                        <td className="py-4 px-4">
                          <DifficultyStars level={row.difficulty} />
                        </td>
                        <td className="py-4 pl-4 pr-6">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-[var(--font-mono)] text-[12px] text-[#86868B] whitespace-nowrap">
                              {row.reference}
                            </span>
                            <ChevronRight
                              className="w-4 h-4 text-[#C7C7CC] dark:text-[#636366] group-hover:text-[#1D1D1F] dark:group-hover:text-[#F5F5F7] group-hover:translate-x-0.5 transition-all duration-150 shrink-0"
                              aria-hidden="true"
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked List (< md) */}
            <div className="md:hidden divide-y divide-[#F0F0F0] dark:divide-[#222227]">
              {filteredRows.map((row) => {
                if (row.kind === 'unit') {
                  return (
                    <div
                      key={row.id}
                      className="px-4 py-3.5 bg-[#FAFAFA] dark:bg-[#1A1A1E] flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-[16px]" aria-hidden="true">
                          {row.emoji}
                        </span>
                        <span className="text-[13px] font-semibold tracking-[0.04em] text-[#515154] dark:text-[#D1D1D6]">
                          {row.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TagBadge tag={row.tag} />
                        <EraBadge era={row.era} />
                      </div>
                    </div>
                  );
                }

                const prog = progressMap[row.id];
                const hasPractice =
                  prog?.bestMcPercent !== undefined || prog?.oralCompleted;

                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => onSelectTopic(row)}
                    className="w-full text-left px-4 py-4 hover:bg-[#FAFAFA] dark:hover:bg-white/[0.04] active:bg-[#F5F5F7] dark:active:bg-white/[0.06] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0 space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[18px] leading-none shrink-0" aria-hidden="true">
                          {row.emoji}
                        </span>
                        <span className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                          {row.title}
                        </span>
                        {hasPractice && (
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80] shrink-0"
                            aria-label="Tema practicado"
                          />
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <TagBadge tag={row.tag} />
                        <EraBadge era={row.era} />
                        <DifficultyStars level={row.difficulty} />
                      </div>
                      <p className="font-[var(--font-mono)] text-[12px] text-[#86868B]">
                        {row.reference}
                      </p>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 text-[#C7C7CC] dark:text-[#636366] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
