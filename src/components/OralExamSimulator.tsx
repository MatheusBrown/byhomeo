import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCheck,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { useState } from 'react';
import { SyllabusTopicRow } from '../data/subjectsData';

interface OralExamSimulatorProps {
  topic: SyllabusTopicRow;
  onBackToTopic: () => void;
  onSwitchToMc: () => void;
  onComplete: () => void;
}

export function OralExamSimulator({
  topic,
  onBackToTopic,
  onSwitchToMc,
  onComplete,
}: OralExamSimulatorProps) {
  const questions = topic.oralQuestions;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [checkedCriteria, setCheckedCriteria] = useState<Record<number, boolean>>(
    {}
  );
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progressPercent = finished
    ? 100
    : Math.round(((currentIndex + (revealed ? 1 : 0)) / questions.length) * 100);

  const toggleCriterion = (idx: number) => {
    setCheckedCriteria((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setRevealed(false);
      setCheckedCriteria({});
    } else {
      onComplete();
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setRevealed(false);
    setCheckedCriteria({});
    setFinished(false);
  };

  if (finished) {
    return (
      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-subtle-fade">
        <button
          type="button"
          onClick={onBackToTopic}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al tema
        </button>

        <div className="rounded-[24px] border border-[#F0F0F0] dark:border-[#242429] bg-white dark:bg-[#141416] p-8 sm:p-12 text-center">
          <p className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-3">
            Práctica de Examen Oral · {topic.title}
          </p>
          <h1 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7]">
            Completaste todas las consignas orales.
          </h1>
          <p className="text-[15px] text-[#6E6E73] dark:text-[#A1A1A6] mt-3 max-w-md mx-auto leading-relaxed">
            Repasaste {questions.length}{' '}
            {questions.length === 1 ? 'pregunta de mesa' : 'preguntas de mesa'}. Podés repetir la práctica en voz alta o evaluar precisión con el Multiple Choice.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] text-[14px] font-medium hover:bg-[#333336] dark:hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Repetir preguntas de oral
            </button>
            <button
              type="button"
              onClick={onSwitchToMc}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#1C1C1E] border border-[#E5E5EA] dark:border-[#2E2E34] text-[#1D1D1F] dark:text-[#F5F5F7] text-[14px] font-medium hover:bg-[#FAFAFA] dark:hover:bg-[#26262B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ClipboardCheck className="w-4 h-4" />
              Ir a Multiple Choice
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-subtle-fade">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={onBackToTopic}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al tema
        </button>

        <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums">
          Pregunta oral {currentIndex + 1} de {questions.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progreso de examen oral"
        className="w-full h-1.5 rounded-full bg-[#F0F0F0] dark:bg-[#242429] overflow-hidden mb-9"
      >
        <div
          className="h-full bg-[#1D1D1F] dark:bg-[#F5F5F7] rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Oral Flashcard */}
      <div className="rounded-[24px] border border-[#F0F0F0] dark:border-[#242429] bg-white dark:bg-[#141416] overflow-hidden">
        <div className="p-7 sm:p-10">
          <div className="flex items-center justify-between gap-3 mb-4">
            <p className="text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
              {topic.emoji} {topic.title} · Simulación de Examen Oral
            </p>
            <span className="font-[var(--font-mono)] text-[11px] text-[#86868B]">
              {topic.reference}
            </span>
          </div>

          <h1 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.3]">
            “{currentQuestion.prompt}”
          </h1>

          {currentQuestion.context && (
            <p className="mt-3 text-[14px] text-[#6E6E73] dark:text-[#A1A1A6]">
              {currentQuestion.context}
            </p>
          )}

          {!revealed ? (
            <div className="mt-9 pt-7 border-t border-[#F0F0F0] dark:border-[#242429] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">
                Respondé en voz alta estructurando el concepto antes de revelar la guía.
              </p>
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] text-[14px] font-medium hover:bg-[#333336] dark:hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Eye className="w-4 h-4" />
                Ver respuesta esperada / Criterios clave
              </button>
            </div>
          ) : (
            <div className="mt-8 pt-8 border-t border-[#F0F0F0] dark:border-[#242429] space-y-7 animate-subtle-fade">
              <div>
                <h2 className="text-[13px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6] mb-2.5">
                  Respuesta esperada
                </h2>
                <p className="text-[15px] leading-[1.7] text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {currentQuestion.expectedAnswer}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h2 className="text-[13px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
                    Criterios clave (marcá los que mencionaste)
                  </h2>
                  <span className="text-[12px] text-[#86868B] tabular-nums">
                    {Object.values(checkedCriteria).filter(Boolean).length}/
                    {currentQuestion.keyCriteria.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {currentQuestion.keyCriteria.map((criterion, idx) => {
                    const checked = Boolean(checkedCriteria[idx]);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleCriterion(idx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${
                          checked
                            ? 'bg-[#F0FDF4] dark:bg-[#22C55E]/12 border-[#BBF7D0] dark:border-[#22C55E]/40 text-[#14532D] dark:text-[#BBF7D0]'
                            : 'bg-[#FAFAFA] dark:bg-[#1A1A1E] border-[#F0F0F0] dark:border-[#28282E] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#D2D2D7] dark:hover:border-[#42424A]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#16A34A] border-[#16A34A] text-white'
                              : 'bg-white dark:bg-[#141416] border-[#D2D2D7] dark:border-[#42424A]'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                        </span>
                        <span className="text-[14px] leading-[1.5]">
                          {criterion}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#F0F0F0] dark:border-[#242429] flex items-center justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] text-[14px] font-medium hover:bg-[#333336] dark:hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {currentIndex + 1 < questions.length
                    ? 'Siguiente pregunta'
                    : 'Finalizar práctica'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
