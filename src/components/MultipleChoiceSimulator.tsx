import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mic,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { SyllabusTopicRow } from '../data/subjectsData';

interface MultipleChoiceSimulatorProps {
  topic: SyllabusTopicRow;
  onBackToTopic: () => void;
  onSwitchToOral: () => void;
  onComplete: (percent: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function MultipleChoiceSimulator({
  topic,
  onBackToTopic,
  onSwitchToOral,
  onComplete,
}: MultipleChoiceSimulatorProps) {
  const questions = topic.multipleChoice;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    questions.map(() => null)
  );
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect =
    isAnswered && selectedOption === currentQuestion.correctIndex;

  const progressPercent = finished
    ? 100
    : Math.round(((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100);

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optionIndex;
      return next;
    });
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const correctTotal = questions.reduce((acc, q, idx) => {
        const chosen = idx === currentIndex ? selectedOption : answers[idx];
        return acc + (chosen === q.correctIndex ? 1 : 0);
      }, 0);
      const percent = Math.round((correctTotal / questions.length) * 100);
      onComplete(percent);
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers(questions.map(() => null));
    setFinished(false);
  };

  // Keyboard support: 1-4 selects option, Enter advances
  useEffect(() => {
    if (finished) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isAnswered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < currentQuestion.options.length) {
          handleSelectOption(idx);
        }
      } else if (isAnswered && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (finished) {
    const score = questions.reduce(
      (acc, q, idx) => acc + (answers[idx] === q.correctIndex ? 1 : 0),
      0
    );
    const percent = Math.round((score / questions.length) * 100);

    const summaryMessage =
      percent === 100
        ? 'Excelente dominio del tema. Estás listo para el parcial.'
        : percent >= 70
          ? 'Muy buen desempeño. Repasá los detalles conceptuales marcados abajo.'
          : 'Buen punto de partida. Revisá los conceptos clave y volvé a intentarlo.';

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

        <div className="rounded-[24px] border border-[#F0F0F0] dark:border-[#242429] bg-white dark:bg-[#141416] p-7 sm:p-10 text-center">
          <p className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
            Simulado Multiple Choice · {topic.title}
          </p>
          <p className="text-[48px] sm:text-[56px] font-semibold tracking-[-0.04em] text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums leading-none my-4">
            {percent}%
          </p>
          <p className="text-[15px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
            {score} de {questions.length} respuestas correctas
          </p>
          <p className="text-[14px] text-[#6E6E73] dark:text-[#A1A1A6] mt-2 max-w-md mx-auto">
            {summaryMessage}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] text-[14px] font-medium hover:bg-[#333336] dark:hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Reintentar simulado
            </button>
            <button
              type="button"
              onClick={onSwitchToOral}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#1C1C1E] border border-[#E5E5EA] dark:border-[#2E2E34] text-[#1D1D1F] dark:text-[#F5F5F7] text-[14px] font-medium hover:bg-[#FAFAFA] dark:hover:bg-[#26262B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Mic className="w-4 h-4" />
              Practicar Oral
            </button>
          </div>
        </div>

        {/* Review Breakdown */}
        <div className="mt-8 space-y-4">
          <h2 className="text-[16px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Revisión de respuestas
          </h2>
          {questions.map((q, idx) => {
            const chosen = answers[idx];
            const ok = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[#F0F0F0] dark:border-[#242429] bg-white dark:bg-[#141416] p-5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                    <span className="tabular-nums text-[#86868B] mr-1.5">
                      {idx + 1}.
                    </span>
                    {q.question}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 text-[12px] font-semibold shrink-0 ${
                      ok ? 'text-[#15803D] dark:text-[#4ADE80]' : 'text-[#BE123C] dark:text-[#FB7185]'
                    }`}
                  >
                    {ok ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Correcta
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        Incorrecta
                      </>
                    )}
                  </span>
                </div>
                {!ok && chosen !== null && (
                  <p className="text-[13px] text-[#BE123C] dark:text-[#FB7185]">
                    Tu respuesta: {q.options[chosen]}
                  </p>
                )}
                <p className="text-[13px] text-[#15803D] dark:text-[#4ADE80] font-medium">
                  Respuesta correcta: {q.options[q.correctIndex]}
                </p>
                <p className="text-[13px] leading-[1.6] text-[#515154] dark:text-[#D1D1D6]">
                  {q.explanation}
                </p>
                <p className="font-[var(--font-mono)] text-[11px] text-[#86868B]">
                  {q.conceptRef}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-subtle-fade">
      {/* Top Bar */}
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
          Pregunta {currentIndex + 1} de {questions.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progreso del simulado"
        className="w-full h-1.5 rounded-full bg-[#F0F0F0] dark:bg-[#242429] overflow-hidden mb-9"
      >
        <div
          className="h-full bg-[#1D1D1F] dark:bg-[#F5F5F7] rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Question Container */}
      <div className="rounded-[24px] border border-[#F0F0F0] dark:border-[#242429] bg-white dark:bg-[#141416] p-6 sm:p-9">
        <p className="text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-3">
          {topic.emoji} {topic.title} · Multiple Choice
        </p>

        <h1 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.35] mb-7">
          {currentQuestion.question}
        </h1>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === currentQuestion.correctIndex;

            let optionClasses =
              'border-[#EBEBEF] dark:border-[#2A2A30] bg-white dark:bg-[#18181C] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#1D1D1F]/40 dark:hover:border-white/35 hover:bg-[#FAFAFA] dark:hover:bg-[#1F1F24]';
            let letterClasses = 'bg-[#F5F5F7] dark:bg-[#26262C] text-[#515154] dark:text-[#D1D1D6]';

            if (isAnswered) {
              if (isRightOption) {
                optionClasses =
                  'border-[#86EFAC] dark:border-[#22C55E]/50 bg-[#F0FDF4] dark:bg-[#22C55E]/12 text-[#14532D] dark:text-[#BBF7D0]';
                letterClasses = 'bg-[#16A34A] text-white';
              } else if (isSelected && !isRightOption) {
                optionClasses =
                  'border-[#FDA4AF] dark:border-[#F43F5E]/50 bg-[#FFF1F2] dark:bg-[#F43F5E]/12 text-[#881337] dark:text-[#FECDD3]';
                letterClasses = 'bg-[#E11D48] text-white';
              } else {
                optionClasses =
                  'border-[#F0F0F0] dark:border-[#222227] bg-white dark:bg-[#141416] text-[#86868B] opacity-70';
                letterClasses = 'bg-[#F5F5F7] dark:bg-[#222227] text-[#AEAEB2] dark:text-[#636366]';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left px-4 py-4 rounded-2xl border transition-all duration-150 flex items-start gap-3.5 ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${optionClasses} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/25 dark:focus-visible:ring-white/30`}
              >
                <span
                  className={`w-7 h-7 rounded-lg text-[12px] font-semibold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${letterClasses}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="text-[15px] leading-[1.5] flex-1 pt-0.5">
                  {option}
                </span>
                {isAnswered && isRightOption && (
                  <CheckCircle2
                    className="w-5 h-5 text-[#16A34A] dark:text-[#4ADE80] shrink-0 mt-0.5"
                    aria-label="Opción correcta"
                  />
                )}
                {isAnswered && isSelected && !isRightOption && (
                  <XCircle
                    className="w-5 h-5 text-[#E11D48] dark:text-[#FB7185] shrink-0 mt-0.5"
                    aria-label="Opción incorrecta"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback Panel */}
        {isAnswered && (
          <div
            className={`mt-6 rounded-2xl p-5 border animate-subtle-fade ${
              isCorrect
                ? 'bg-[#F0FDF4] dark:bg-[#22C55E]/10 border-[#BBF7D0] dark:border-[#22C55E]/35'
                : 'bg-[#FFF1F2] dark:bg-[#F43F5E]/10 border-[#FECDD3] dark:border-[#F43F5E]/35'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              {isCorrect ? (
                <CheckCircle2 className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80]" />
              ) : (
                <XCircle className="w-4 h-4 text-[#BE123C] dark:text-[#FB7185]" />
              )}
              <span
                className={`text-[13px] font-semibold ${
                  isCorrect ? 'text-[#15803D] dark:text-[#4ADE80]' : 'text-[#BE123C] dark:text-[#FB7185]'
                }`}
              >
                {isCorrect ? 'Respuesta correcta' : 'Respuesta incorrecta'}
              </span>
            </div>
            <p className="text-[14px] leading-[1.6] text-[#1D1D1F] dark:text-[#F5F5F7]">
              {currentQuestion.explanation}
            </p>
            <p className="mt-2.5 font-[var(--font-mono)] text-[11px] text-[#6E6E73] dark:text-[#A1A1A6]">
              Referencia: {currentQuestion.conceptRef}
            </p>
          </div>
        )}

        {/* Action Footer */}
        <div className="mt-7 pt-6 border-t border-[#F0F0F0] dark:border-[#242429] flex items-center justify-between gap-4">
          <span className="text-[12px] text-[#86868B] hidden sm:inline">
            {isAnswered
              ? 'Presioná Enter para continuar'
              : 'Elegí una opción o usá las teclas 1–4'}
          </span>

          <button
            type="button"
            disabled={!isAnswered}
            onClick={handleNext}
            className={`ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              isAnswered
                ? 'bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] hover:bg-[#333336] dark:hover:bg-white cursor-pointer'
                : 'bg-[#F5F5F7] dark:bg-[#242429] text-[#AEAEB2] dark:text-[#636366] cursor-not-allowed'
            }`}
          >
            {currentIndex + 1 < questions.length
              ? 'Siguiente pregunta'
              : 'Ver puntaje final'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
