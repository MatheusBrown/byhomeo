import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Instagram,
  MessageCircle,
  Mic,
} from 'lucide-react';
import { SITE_CONFIG, SyllabusTopicRow } from '../data/subjectsData';
import { TopicProgress } from './SubjectSyllabusView';
import { DifficultyStars, EraBadge, TagBadge } from './SyllabusBadges';

interface TopicDetailViewProps {
  subjectName: string;
  topic: SyllabusTopicRow;
  progress?: TopicProgress;
  onBack: () => void;
  onStartMultipleChoice: () => void;
  onStartOral: () => void;
}

export function TopicDetailView({
  subjectName,
  topic,
  progress,
  onBack,
  onStartMultipleChoice,
  onStartOral,
}: TopicDetailViewProps) {
  const hasIntro = topic.introduction.trim().length > 0;
  const hasObjectives = topic.objectives.length > 0;
  const hasMc = topic.multipleChoice.length > 0;
  const hasOral = topic.oralQuestions.length > 0;
  const isBlankTopic = !hasIntro && !hasObjectives && !hasMc && !hasOral;

  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-subtle-fade">
      {/* Back Button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-[14px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors mb-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/25 dark:focus-visible:ring-white/30 rounded-md px-1 -ml-1"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al cronograma
      </button>

      {/* Topic Header */}
      <header className="pb-8 border-b border-[#F0F0F0] dark:border-[#242429]">
        <div className="flex flex-wrap items-center gap-2.5 mb-5">
          <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
            {subjectName}
          </span>
          <span aria-hidden="true" className="text-[#D2D2D7] dark:text-[#3A3A40]">
            /
          </span>
          <TagBadge tag={topic.tag} />
          <EraBadge era={topic.era} />
        </div>

        <div className="flex items-start gap-4">
          <span
            className="text-[36px] sm:text-[42px] leading-none pt-0.5 shrink-0"
            aria-hidden="true"
          >
            {topic.emoji}
          </span>
          <div className="min-w-0">
            <h1 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.15]">
              {topic.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">
              {topic.reference && topic.reference !== '—' && (
                <>
                  <span className="font-[var(--font-mono)] text-[12px] text-[#6E6E73] dark:text-[#A1A1A6]">
                    {topic.reference}
                  </span>
                  <span aria-hidden="true" className="text-[#D2D2D7] dark:text-[#3A3A40]">
                    ·
                  </span>
                </>
              )}
              <DifficultyStars level={topic.difficulty} />
              {progress?.bestMcPercent !== undefined && (
                <>
                  <span aria-hidden="true" className="text-[#D2D2D7] dark:text-[#3A3A40]">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#15803D] dark:text-[#4ADE80] font-medium tabular-nums">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Mejor choice: {progress.bestMcPercent}%
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {isBlankTopic ? (
        <div
          aria-label="Contenido pendiente"
          className="min-h-[260px] py-12"
        />
      ) : (
        <>
          {/* Introducción */}
          {hasIntro && (
            <section className="py-8 border-b border-[#F0F0F0] dark:border-[#242429]">
              <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
                Introducción
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#424245] dark:text-[#D1D1D6]">
                {topic.introduction}
              </p>
            </section>
          )}

          {/* Objetivos del tema */}
          {hasObjectives && (
            <section className="py-8 border-b border-[#F0F0F0] dark:border-[#242429]">
              <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] mb-4">
                Objetivos del tema
              </h2>
              <ul className="space-y-3">
                {topic.objectives.map((objective, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#424245] dark:text-[#D1D1D6]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] shrink-0"
                    />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Two Prominent Minimalist Simulator Buttons */}
          {(hasMc || hasOral) && (
            <section className="py-9">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {hasMc && (
                  <button
                    type="button"
                    onClick={onStartMultipleChoice}
                    className="group flex flex-col items-start justify-between gap-4 p-6 rounded-2xl bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] hover:bg-[#333336] dark:hover:bg-white transition-all duration-150 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/40 dark:focus-visible:ring-white/50"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/12 dark:bg-black/10 flex items-center justify-center">
                      <ClipboardCheck className="w-5 h-5 text-white dark:text-[#1D1D1F]" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold tracking-[-0.01em]">
                        Iniciar Simulado Multiple Choice
                      </p>
                      <p className="text-[13px] text-white/70 dark:text-[#1D1D1F]/70 mt-1 tabular-nums">
                        {topic.multipleChoice.length}{' '}
                        {topic.multipleChoice.length === 1 ? 'pregunta' : 'preguntas'} · Feedback inmediato
                      </p>
                    </div>
                  </button>
                )}

                {hasOral && (
                  <button
                    type="button"
                    onClick={onStartOral}
                    className="group flex flex-col items-start justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-[#141416] border border-[#E5E5EA] dark:border-[#2A2A30] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#1D1D1F] dark:hover:border-[#52525B] hover:bg-[#FAFAFA] dark:hover:bg-[#1C1C1E] transition-all duration-150 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/25 dark:focus-visible:ring-white/30"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] dark:bg-[#242429] flex items-center justify-center">
                      <Mic className="w-5 h-5 text-[#1D1D1F] dark:text-[#F5F5F7]" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold tracking-[-0.01em]">
                        Practicar Preguntas de Oral
                      </p>
                      <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6] mt-1 tabular-nums">
                        {topic.oralQuestions.length}{' '}
                        {topic.oralQuestions.length === 1 ? 'consigna' : 'consignas'} · Criterios de cátedra
                      </p>
                    </div>
                  </button>
                )}
              </div>
            </section>
          )}
        </>
      )}

      {/* Bottom Minimalist Apostilla Card */}
      <aside className="mt-4 rounded-2xl border border-[#F0F0F0] dark:border-[#242429] bg-[#FAFAFA] dark:bg-[#141416] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="max-w-md">
          <p className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
            ¿Querés la apostilla completa impresa? Conseguila en la facu
          </p>
          <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6] mt-1.5 leading-relaxed">
            Resumen desarrollado de este tema con gráficos, tablas y preguntas de parcial en formato impreso.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] text-[13px] font-medium hover:bg-[#333336] dark:hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white dark:bg-[#1C1C1E] border border-[#E5E5EA] dark:border-[#2E2E34] text-[#1D1D1F] dark:text-[#F5F5F7] text-[13px] font-medium hover:bg-[#F5F5F7] dark:hover:bg-[#26262B] transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-3.5 h-3.5" />
            Instagram
          </a>
        </div>
      </aside>
    </article>
  );
}
