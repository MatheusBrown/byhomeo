import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  HelpCircle,
  MessageCircle,
  PenLine,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  EraLabel,
  MultipleChoiceQuestion,
  OralQuestion,
  SITE_CONFIG,
  SubjectData,
  SyllabusTopicRow,
} from '../data/subjectsData';
import { useAuthRanking } from '../context/AuthRankingContext';

export type GymMode = 'mc' | 'written' | 'mixed';
export type SelfEvalRating = 'knew' | 'partial' | 'missed';

export type GymQuestionItem =
  | {
      kind: 'mc';
      uid: string;
      topic: SyllabusTopicRow;
      data: MultipleChoiceQuestion;
      isFacultyExam?: boolean;
      facultyEra?: EraLabel;
      facultySource?: string;
      needsGraphReview?: boolean;
    }
  | {
      kind: 'written';
      uid: string;
      topic: SyllabusTopicRow;
      data: OralQuestion;
      isFacultyExam?: boolean;
      facultyEra?: EraLabel;
      facultySource?: string;
    };

export interface GymSessionOutcome {
  subjectId: SubjectData['id'];
  mode: GymMode;
  totalQuestions: number;
  accuracyPercent: number;
  completedAt: string;
}

interface QuestionRecord {
  item: GymQuestionItem;
  mcSelectedIndex?: number;
  mcCorrect?: boolean;
  writtenResponse?: string;
  checkedCriteriaCount?: number;
  selfEval?: SelfEvalRating;
}

interface GymQuizSessionProps {
  subject: SubjectData;
  mode: GymMode;
  questions: GymQuestionItem[];
  onBackToBuilder: () => void;
  onRestartSameConfig: () => void;
  onSessionComplete: (outcome: GymSessionOutcome) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export function GymQuizSession({
  subject,
  mode,
  questions,
  onBackToBuilder,
  onRestartSameConfig,
  onSessionComplete,
}: GymQuizSessionProps) {
  const { user, scoreToast, recordGymScore } = useAuthRanking();
  const [sessionPointsDelta, setSessionPointsDelta] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [records, setRecords] = useState<QuestionRecord[]>([]);
  const [finished, setFinished] = useState(false);

  // Per-question interaction state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [writtenText, setWrittenText] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [checkedCriteria, setCheckedCriteria] = useState<Record<number, boolean>>(
    {}
  );
  const [selfEval, setSelfEval] = useState<SelfEvalRating | null>(null);

  const currentItem = questions[currentIndex];
  const isMc = currentItem?.kind === 'mc';
  const isStepReady = isMc ? selectedOption !== null : revealed && selfEval !== null;

  const progressPercent = finished
    ? 100
    : Math.round(
        ((currentIndex + (isStepReady ? 1 : 0)) / Math.max(questions.length, 1)) *
          100
      );

  const handleSelectMcOption = (idx: number) => {
    if (!currentItem || currentItem.kind !== 'mc' || selectedOption !== null) {
      return;
    }
    setSelectedOption(idx);
    if (user) {
      const isCorrect = idx === currentItem.data.correctIndex;
      const delta = isCorrect ? 10 : -3;
      setSessionPointsDelta((prev) => prev + delta);
      void recordGymScore(delta, isCorrect ? 'correct' : 'wrong');
    }
  };

  const handleSelectSelfEval = (rating: SelfEvalRating) => {
    if (selfEval !== null) return;
    setSelfEval(rating);
    if (user) {
      const delta = rating === 'knew' ? 10 : rating === 'partial' ? 4 : 0;
      const outcome =
        rating === 'knew'
          ? 'correct'
          : rating === 'partial'
            ? 'partial'
            : 'wrong';
      setSessionPointsDelta((prev) => prev + delta);
      void recordGymScore(delta, outcome);
    }
  };

  const toggleCriterion = (idx: number) => {
    setCheckedCriteria((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const computeAccuracy = (allRecords: QuestionRecord[]): number => {
    if (allRecords.length === 0) return 0;
    const points = allRecords.reduce((sum, rec) => {
      if (rec.item.kind === 'mc') {
        return sum + (rec.mcCorrect ? 1 : 0);
      }
      if (rec.selfEval === 'knew') return sum + 1;
      if (rec.selfEval === 'partial') return sum + 0.5;
      return sum;
    }, 0);
    return Math.round((points / allRecords.length) * 100);
  };

  const handleNext = () => {
    if (!currentItem || !isStepReady) return;

    const newRecord: QuestionRecord =
      currentItem.kind === 'mc'
        ? {
            item: currentItem,
            mcSelectedIndex: selectedOption ?? undefined,
            mcCorrect: selectedOption === currentItem.data.correctIndex,
          }
        : {
            item: currentItem,
            writtenResponse: writtenText.trim(),
            checkedCriteriaCount: Object.values(checkedCriteria).filter(Boolean)
              .length,
            selfEval: selfEval ?? 'missed',
          };

    const nextRecords = [...records, newRecord];
    setRecords(nextRecords);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setWrittenText('');
      setRevealed(false);
      setCheckedCriteria({});
      setSelfEval(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const accuracyPercent = computeAccuracy(nextRecords);
      onSessionComplete({
        subjectId: subject.id,
        mode,
        totalQuestions: nextRecords.length,
        accuracyPercent,
        completedAt: new Date().toISOString(),
      });
      setFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Keyboard shortcuts for Multiple Choice (1-5 to pick, Enter to continue)
  useEffect(() => {
    if (finished || !currentItem || currentItem.kind !== 'mc') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedOption === null && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < currentItem.data.options.length) {
          handleSelectMcOption(idx);
        }
      } else if (selectedOption !== null && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const summaryStats = useMemo(() => {
    const mcRecords = records.filter((r) => r.item.kind === 'mc');
    const writtenRecords = records.filter((r) => r.item.kind === 'written');

    const mcCorrect = mcRecords.filter((r) => r.mcCorrect).length;
    const knewCount = writtenRecords.filter((r) => r.selfEval === 'knew').length;
    const partialCount = writtenRecords.filter(
      (r) => r.selfEval === 'partial'
    ).length;
    const missedCount = writtenRecords.filter(
      (r) => r.selfEval === 'missed'
    ).length;

    const accuracy = computeAccuracy(records);

    // Group performance by topic to flag topics needing more review
    const byTopicMap = new Map<
      string,
      {
        topic: SyllabusTopicRow;
        total: number;
        points: number;
        missedOrPartial: number;
      }
    >();

    records.forEach((rec) => {
      const id = rec.item.topic.id;
      const existing = byTopicMap.get(id) ?? {
        topic: rec.item.topic,
        total: 0,
        points: 0,
        missedOrPartial: 0,
      };
      existing.total += 1;
      if (rec.item.kind === 'mc') {
        if (rec.mcCorrect) existing.points += 1;
        else existing.missedOrPartial += 1;
      } else {
        if (rec.selfEval === 'knew') existing.points += 1;
        else if (rec.selfEval === 'partial') {
          existing.points += 0.5;
          existing.missedOrPartial += 1;
        } else {
          existing.missedOrPartial += 1;
        }
      }
      byTopicMap.set(id, existing);
    });

    const topicBreakdown = Array.from(byTopicMap.values())
      .map((entry) => ({
        ...entry,
        percent: Math.round((entry.points / entry.total) * 100),
      }))
      .sort((a, b) => a.percent - b.percent);

    const topicsToReview = topicBreakdown.filter((t) => t.percent < 85);

    return {
      mcRecords,
      writtenRecords,
      mcCorrect,
      knewCount,
      partialCount,
      missedCount,
      accuracy,
      topicBreakdown,
      topicsToReview,
    };
  }, [records]);

  if (!currentItem && !finished) {
    return null;
  }

  // ===================== FINAL RESULTS SUMMARY =====================
  if (finished) {
    const ringRadius = 46;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringOffset =
      ringCircumference - (summaryStats.accuracy / 100) * ringCircumference;

    const summaryHeadline =
      summaryStats.accuracy >= 85
        ? 'Excelente nivel de entrenamiento.'
        : summaryStats.accuracy >= 60
          ? 'Buen avance. Ya sabés dónde ajustar.'
          : 'Buen diagnóstico inicial para repasar.';

    return (
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-subtle-fade">
        <button
          type="button"
          onClick={onBackToBuilder}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Configurar otro entrenamiento
        </button>

        {/* Main Summary Card */}
        <div className="rounded-[28px] border border-[#EAEAEF] dark:border-[#242429] bg-white dark:bg-[#141416] p-7 sm:p-10 shadow-[0_20px_50px_-34px_rgba(0,0,0,0.12)] dark:shadow-none">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
            <div className="text-center md:text-left max-w-lg">
              <p className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
                Resumen del Gym · {subject.name} ·{' '}
                {mode === 'mc'
                  ? 'Multiple Choice'
                  : mode === 'written'
                    ? 'Respuesta escrita'
                    : 'Mixto'}
              </p>
              <h1 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] mt-2 leading-[1.15]">
                {summaryHeadline}
              </h1>
              <p className="text-[14px] sm:text-[15px] text-[#6E6E73] dark:text-[#A1A1A6] mt-2.5 leading-relaxed">
                Completaste {records.length}{' '}
                {records.length === 1 ? 'consigna' : 'consignas'} distribuidas en{' '}
                {summaryStats.topicBreakdown.length}{' '}
                {summaryStats.topicBreakdown.length === 1 ? 'tema' : 'temas'}.
              </p>

              {/* Breakdown Metrics */}
              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-3 text-[13px] tabular-nums">
                {summaryStats.mcRecords.length > 0 && (
                  <div>
                    <span className="text-[#86868B] block text-[11px]">
                      Multiple Choice
                    </span>
                    <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] text-[15px]">
                      {summaryStats.mcCorrect} / {summaryStats.mcRecords.length}{' '}
                      correctas
                    </span>
                  </div>
                )}

                {summaryStats.writtenRecords.length > 0 && (
                  <>
                    <div>
                      <span className="text-[#86868B] block text-[11px]">
                        Lo sabía
                      </span>
                      <span className="font-semibold text-[#0E4D3A] dark:text-[#34D399] text-[15px]">
                        {summaryStats.knewCount}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#86868B] block text-[11px]">
                        Me faltó algo
                      </span>
                      <span className="font-semibold text-[#B5812B] dark:text-[#E5BA73] text-[15px]">
                        {summaryStats.partialCount}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#86868B] block text-[11px]">
                        No lo sabía
                      </span>
                      <span className="font-semibold text-[#BE123C] dark:text-[#FB7185] text-[15px]">
                        {summaryStats.missedCount}
                      </span>
                    </div>
                  </>
                )}
                {user && (
                  <div>
                    <span className="text-[#86868B] block text-[11px]">
                      Puntos en sesión
                    </span>
                    <span
                      className={`font-semibold text-[15px] font-mono tabular-nums ${
                        sessionPointsDelta > 0
                          ? 'text-[#0E4D3A] dark:text-[#34D399]'
                          : sessionPointsDelta < 0
                            ? 'text-[#BE123C] dark:text-[#FB7185]'
                            : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                      }`}
                    >
                      {sessionPointsDelta > 0
                        ? `+${sessionPointsDelta}`
                        : sessionPointsDelta < 0
                          ? `−${Math.abs(sessionPointsDelta)}`
                          : '0'}{' '}
                      pts
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* ProHealth-inspired Accuracy Ring */}
            <div className="relative w-[124px] h-[124px] shrink-0 flex items-center justify-center">
              <svg
                className="w-full h-full -rotate-90"
                viewBox="0 0 112 112"
                aria-hidden="true"
              >
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  strokeWidth="8"
                  fill="none"
                  className="stroke-[#F0F0F4] dark:stroke-[#24242A]"
                />
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="stroke-[#0E4D3A] dark:stroke-[#2EB68B] transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[28px] font-semibold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums leading-none">
                  {summaryStats.accuracy}%
                </span>
                <span className="text-[11px] text-[#86868B] mt-1">
                  precisión
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 pt-7 border-t border-[#F0F0F2] dark:border-[#242429] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRestartSameConfig}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E4D3A] dark:bg-[#1E8E68] text-white text-[14px] font-medium hover:bg-[#0A3B2C] dark:hover:bg-[#167655] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Entrenar de nuevo
            </button>
            <button
              type="button"
              onClick={onBackToBuilder}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F5F7] dark:bg-[#1E1E24] text-[#1D1D1F] dark:text-[#F5F5F7] text-[14px] font-medium hover:bg-[#EAEAEF] dark:hover:bg-[#282830] transition-colors cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Elegir otros temas
            </button>
          </div>
        </div>

        {/* Topics Needing Review */}
        <div className="mt-8 rounded-[24px] border border-[#EAEAEF] dark:border-[#242429] bg-white dark:bg-[#141416] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7]">
              {summaryStats.topicsToReview.length > 0
                ? 'Temas sugeridos para repasar'
                : 'Desempeño por tema'}
            </h2>
            <span className="text-[12px] text-[#86868B] tabular-nums">
              {summaryStats.topicsToReview.length > 0
                ? `${summaryStats.topicsToReview.length} ${
                    summaryStats.topicsToReview.length === 1 ? 'tema' : 'temas'
                  } debajo del 85%`
                : 'Todos los temas por encima del 85%'}
            </span>
          </div>

          <div className="divide-y divide-[#F2F2F5] dark:divide-[#222228]">
            {(summaryStats.topicsToReview.length > 0
              ? summaryStats.topicsToReview
              : summaryStats.topicBreakdown
            ).map((entry) => {
              const needsWork = entry.percent < 60;
              const moderate = entry.percent >= 60 && entry.percent < 85;
              return (
                <div
                  key={entry.topic.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-[14px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                      <span className="mr-2" aria-hidden="true">
                        {entry.topic.emoji}
                      </span>
                      {entry.topic.title}
                    </p>
                    <p className="text-[12px] text-[#86868B] mt-0.5 tabular-nums">
                      {entry.topic.era} · {entry.total}{' '}
                      {entry.total === 1 ? 'pregunta' : 'preguntas'}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:block w-24 h-1.5 rounded-full bg-[#F0F0F4] dark:bg-[#24242A] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          needsWork
                            ? 'bg-[#E11D48]'
                            : moderate
                              ? 'bg-[#D5A65E]'
                              : 'bg-[#0E4D3A] dark:bg-[#2EB68B]'
                        }`}
                        style={{ width: `${Math.max(entry.percent, 6)}%` }}
                      />
                    </div>
                    <span
                      className={`text-[13px] font-semibold tabular-nums min-w-[40px] text-right ${
                        needsWork
                          ? 'text-[#BE123C] dark:text-[#FB7185]'
                          : moderate
                            ? 'text-[#A67422] dark:text-[#E5BA73]'
                            : 'text-[#0E4D3A] dark:text-[#34D399]'
                      }`}
                    >
                      {entry.percent}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Question-by-question Review */}
        <div className="mt-8 space-y-3.5">
          <h2 className="text-[16px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7]">
            Detalle de consignas ({records.length})
          </h2>

          {records.map((rec, idx) => {
            if (rec.item.kind === 'mc') {
              const q = rec.item.data;
              const ok = Boolean(rec.mcCorrect);
              return (
                <div
                  key={rec.item.uid}
                  className="rounded-2xl border border-[#EAEAEF] dark:border-[#242429] bg-white dark:bg-[#141416] p-5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#86868B] mb-1 flex flex-wrap items-center gap-1.5">
                        <span>
                          {rec.item.topic.emoji} {rec.item.topic.title} · Multiple Choice
                        </span>
                        {rec.item.isFacultyExam && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0E4D3A]/[0.08] dark:bg-[#2EB68B]/[0.14] text-[#0E4D3A] dark:text-[#34D399] border border-[#0E4D3A]/15 dark:border-[#2EB68B]/25 text-[10px] font-medium">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#D5A65E]"
                              aria-hidden="true"
                            />
                            {rec.item.facultyEra ?? rec.item.topic.era} · Examen real
                          </span>
                        )}
                      </p>
                      <p className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                        <span className="tabular-nums text-[#86868B] mr-1.5">
                          {idx + 1}.
                        </span>
                        {q.question}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-[12px] font-semibold shrink-0 ${
                        ok
                          ? 'text-[#0E4D3A] dark:text-[#34D399]'
                          : 'text-[#BE123C] dark:text-[#FB7185]'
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

                  {!ok && rec.mcSelectedIndex !== undefined && (
                    <p className="text-[13px] text-[#BE123C] dark:text-[#FB7185]">
                      Tu respuesta: {q.options[rec.mcSelectedIndex]}
                    </p>
                  )}
                  <p className="text-[13px] text-[#0E4D3A] dark:text-[#34D399] font-medium">
                    Correcta: {q.options[q.correctIndex]}
                  </p>
                  <p className="text-[13px] leading-[1.6] text-[#515154] dark:text-[#D1D1D6]">
                    {q.explanation}
                  </p>
                </div>
              );
            }

            const q = rec.item.data;
            const evalLabel =
              rec.selfEval === 'knew'
                ? 'Lo sabía'
                : rec.selfEval === 'partial'
                  ? 'Me faltó algo'
                  : 'No lo sabía';
            const evalColor =
              rec.selfEval === 'knew'
                ? 'text-[#0E4D3A] dark:text-[#34D399]'
                : rec.selfEval === 'partial'
                  ? 'text-[#A67422] dark:text-[#E5BA73]'
                  : 'text-[#BE123C] dark:text-[#FB7185]';

            return (
              <div
                key={rec.item.uid}
                className="rounded-2xl border border-[#EAEAEF] dark:border-[#242429] bg-white dark:bg-[#141416] p-5 space-y-2"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#86868B] mb-1 flex flex-wrap items-center gap-1.5">
                      <span>
                        {rec.item.topic.emoji} {rec.item.topic.title} · Respuesta escrita
                      </span>
                      {rec.item.isFacultyExam && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0E4D3A]/[0.08] dark:bg-[#2EB68B]/[0.14] text-[#0E4D3A] dark:text-[#34D399] border border-[#0E4D3A]/15 dark:border-[#2EB68B]/25 text-[10px] font-medium">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#D5A65E]"
                            aria-hidden="true"
                          />
                          {rec.item.facultyEra ?? rec.item.topic.era} · Examen real
                        </span>
                      )}
                    </p>
                    <p className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                      <span className="tabular-nums text-[#86868B] mr-1.5">
                        {idx + 1}.
                      </span>
                      {q.prompt}
                    </p>
                  </div>
                  <span
                    className={`text-[12px] font-semibold shrink-0 ${evalColor}`}
                  >
                    {evalLabel}
                  </span>
                </div>
                {rec.writtenResponse && (
                  <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6] italic">
                    Tu desarrollo: “{rec.writtenResponse}”
                  </p>
                )}
                <p className="text-[13px] leading-[1.6] text-[#515154] dark:text-[#D1D1D6]">
                  <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Guía esperada:{' '}
                  </span>
                  {q.expectedAnswer}
                </p>
              </div>
            );
          })}
        </div>

        {/* Minimalist Printed Study Guides (Apostillas) CTA */}
        <div className="mt-10 rounded-[24px] border border-[#EAEAEF] dark:border-[#242429] bg-[#F7F8FA] dark:bg-[#141416] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#0E4D3A]/10 dark:bg-[#2EB68B]/15 text-[#0E4D3A] dark:text-[#2EB68B] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-[-0.01em]">
                Apostillas impresas de {subject.name}
              </p>
              <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                Repasá los esquemas y puntos de cátedra en papel.{' '}
                {SITE_CONFIG.apostillaLocation}.
              </p>
            </div>
          </div>

          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0E4D3A]/30 dark:border-[#2EB68B]/40 text-[#0E4D3A] dark:text-[#34D399] hover:bg-[#0E4D3A] hover:text-white dark:hover:bg-[#1E8E68] dark:hover:text-white text-[13px] font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            Consultar por WhatsApp
          </a>
        </div>
      </section>
    );
  }

  // ===================== ACTIVE QUESTION SCREEN =====================
  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14 animate-subtle-fade">
      {/* Top Navigation & Counter */}
      <div className="flex items-center justify-between gap-4 mb-5">
        <button
          type="button"
          onClick={onBackToBuilder}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Configurar otro entrenamiento
        </button>

        <div className="flex items-center gap-2.5">
          {scoreToast && (
            <span
              key={scoreToast.id}
              role="status"
              aria-live="polite"
              className={`animate-score-pill inline-flex items-center px-2.5 py-0.5 rounded-full font-mono text-[12px] font-semibold tabular-nums border ${
                scoreToast.delta >= 10
                  ? 'bg-[#0E4D3A]/10 dark:bg-[#2EB68B]/18 text-[#0E4D3A] dark:text-[#34D399] border-[#0E4D3A]/20 dark:border-[#2EB68B]/30'
                  : scoreToast.delta > 0
                    ? 'bg-[#D5A65E]/15 text-[#9A6F28] dark:text-[#E7C07D] border-[#D5A65E]/35'
                    : scoreToast.delta < 0
                      ? 'bg-rose-500/10 text-[#BE123C] dark:text-[#FB7185] border-rose-500/25'
                      : 'bg-[#F5F5F7] dark:bg-white/[0.08] text-[#6E6E73] dark:text-[#A1A1A6] border-black/[0.08] dark:border-white/[0.10]'
              }`}
            >
              {scoreToast.label}
            </span>
          )}
          <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums whitespace-nowrap">
            Pregunta {currentIndex + 1} de {questions.length}
          </span>
        </div>
      </div>

      {/* Thin Progress Bar */}
      <div
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progreso del entrenamiento"
        className="w-full h-1.5 rounded-full bg-[#EFEFF3] dark:bg-[#222228] overflow-hidden mb-8"
      >
        <div
          className="h-full bg-[#0E4D3A] dark:bg-[#2EB68B] rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Distraction-free Question Card */}
      <div className="rounded-[28px] border border-[#EAEAEF] dark:border-[#242429] bg-white dark:bg-[#141416] p-6 sm:p-10 shadow-[0_20px_50px_-36px_rgba(0,0,0,0.1)] dark:shadow-none">
        {/* Clean Unboxed Metadata Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#6E6E73] dark:text-[#A1A1A6] mb-4">
          <span className="font-medium">
            {currentItem.topic.emoji} {currentItem.topic.title} ·{' '}
            {currentItem.topic.era}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {currentItem.isFacultyExam && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0E4D3A]/[0.08] dark:bg-[#2EB68B]/[0.14] text-[#0E4D3A] dark:text-[#34D399] border border-[#0E4D3A]/15 dark:border-[#2EB68B]/25 text-[11px] font-medium">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#D5A65E]"
                  aria-hidden="true"
                />
                {currentItem.facultyEra ?? currentItem.topic.era} · Examen real
              </span>
            )}
            {currentItem.kind === 'mc' && currentItem.needsGraphReview && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#6E6E73] dark:text-[#A1A1A6] border border-black/[0.06] dark:border-white/[0.08] text-[10.5px] font-medium">
                Requiere gráfico original
              </span>
            )}
            <span className="font-[var(--font-mono)] text-[11px] text-[#86868B]">
              {currentItem.kind === 'mc' ? 'Multiple Choice' : 'Respuesta escrita'}
            </span>
          </div>
        </div>

        {currentItem.kind === 'mc' ? (
          <>
            <h1 className="text-[20px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.35] mb-7">
              {currentItem.data.question}
            </h1>

            {/* 4 Clean Option Cards */}
            <div className="space-y-3">
              {currentItem.data.options.map((option, idx) => {
                const isAnswered = selectedOption !== null;
                const isSelected = selectedOption === idx;
                const isRightOption = idx === currentItem.data.correctIndex;

                let cardStyle =
                  'border-[#EBEBEF] dark:border-[#282830] bg-white dark:bg-[#18181D] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#0E4D3A]/45 dark:hover:border-[#2EB68B]/50 hover:bg-[#FAFAFC] dark:hover:bg-[#1E1E24]';
                let letterStyle =
                  'bg-[#F5F5F7] dark:bg-[#24242C] text-[#515154] dark:text-[#D1D1D6]';

                if (isAnswered) {
                  if (isRightOption) {
                    cardStyle =
                      'border-[#86EFAC] dark:border-[#22C55E]/50 bg-[#F0FDF4] dark:bg-[#22C55E]/12 text-[#14532D] dark:text-[#BBF7D0]';
                    letterStyle = 'bg-[#16A34A] text-white';
                  } else if (isSelected && !isRightOption) {
                    cardStyle =
                      'border-[#FDA4AF] dark:border-[#F43F5E]/50 bg-[#FFF1F2] dark:bg-[#F43F5E]/12 text-[#881337] dark:text-[#FECDD3]';
                    letterStyle = 'bg-[#E11D48] text-white';
                  } else {
                    cardStyle =
                      'border-[#F0F0F2] dark:border-[#202026] bg-white dark:bg-[#141416] text-[#86868B] opacity-65';
                    letterStyle =
                      'bg-[#F5F5F7] dark:bg-[#202026] text-[#AEAEB2] dark:text-[#636366]';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectMcOption(idx)}
                    className={`w-full text-left px-4 py-4 rounded-2xl border transition-all duration-150 flex items-start gap-3.5 ${
                      isAnswered ? 'cursor-default' : 'cursor-pointer'
                    } ${cardStyle} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A]/35`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg text-[12px] font-semibold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${letterStyle}`}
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

            {/* Instant Feedback & Concept Citation */}
            {selectedOption !== null && (
              <div
                className={`mt-6 rounded-2xl p-5 border animate-subtle-fade ${
                  selectedOption === currentItem.data.correctIndex
                    ? 'bg-[#F0FDF4] dark:bg-[#22C55E]/10 border-[#BBF7D0] dark:border-[#22C55E]/35'
                    : 'bg-[#FFF1F2] dark:bg-[#F43F5E]/10 border-[#FECDD3] dark:border-[#F43F5E]/35'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {selectedOption === currentItem.data.correctIndex ? (
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80]" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#BE123C] dark:text-[#FB7185]" />
                  )}
                  <span
                    className={`text-[13px] font-semibold ${
                      selectedOption === currentItem.data.correctIndex
                        ? 'text-[#15803D] dark:text-[#4ADE80]'
                        : 'text-[#BE123C] dark:text-[#FB7185]'
                    }`}
                  >
                    {selectedOption === currentItem.data.correctIndex
                      ? 'Respuesta correcta'
                      : 'Respuesta incorrecta'}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.6] text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {currentItem.data.explanation}
                </p>
                <p className="mt-2.5 font-[var(--font-mono)] text-[11px] text-[#6E6E73] dark:text-[#A1A1A6]">
                  Concepto clave: {currentItem.data.conceptRef}
                </p>
                {currentItem.isFacultyExam && (
                  <p className="mt-1 font-[var(--font-mono)] text-[10.5px] text-[#86868B]">
                    Fuente: Examen real de la facultad ({currentItem.facultyEra ?? currentItem.topic.era})
                  </p>
                )}
              </div>
            )}
          </>
        ) : (
          /* ===================== WRITTEN ANSWER QUESTION ===================== */
          <>
            <h1 className="text-[21px] sm:text-[25px] font-semibold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.32]">
              “{currentItem.data.prompt}”
            </h1>

            {currentItem.data.context && (
              <p className="mt-2.5 text-[14px] text-[#6E6E73] dark:text-[#A1A1A6]">
                {currentItem.data.context}
              </p>
            )}

            {/* Open-ended Student Textarea */}
            <div className="mt-6">
              <label
                htmlFor="gym-written-answer"
                className="flex items-center gap-1.5 text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-2"
              >
                <PenLine className="w-3.5 h-3.5" />
                Tu respuesta
              </label>
              <textarea
                id="gym-written-answer"
                rows={4}
                disabled={revealed}
                value={writtenText}
                onChange={(e) => setWrittenText(e.target.value)}
                placeholder="Escribí los conceptos clave, mecanismos o pasos principales como si respondieras en el parcial..."
                className="w-full rounded-2xl border border-[#E5E5EA] dark:border-[#2C2C34] bg-[#FAFAFC] dark:bg-[#19191E] px-4 py-3.5 text-[15px] leading-[1.6] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#98989F] focus:outline-none focus:border-[#0E4D3A] dark:focus:border-[#2EB68B] focus:bg-white dark:focus:bg-[#1C1C22] transition-colors resize-y disabled:opacity-80"
              />
            </div>

            {!revealed ? (
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[12px] text-[#86868B]">
                  Intentá desarrollar tu respuesta antes de ver la guía oficial.
                </p>
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0E4D3A] dark:bg-[#1E8E68] text-white text-[14px] font-medium hover:bg-[#0A3B2C] dark:hover:bg-[#167655] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Eye className="w-4 h-4" />
                  Corregir / Ver respuesta esperada
                </button>
              </div>
            ) : (
              <div className="mt-7 pt-7 border-t border-[#EFEFF3] dark:border-[#242429] space-y-6 animate-subtle-fade">
                {/* Model Answer */}
                <div className="rounded-2xl bg-[#F7F8FA] dark:bg-[#1A1A20] border border-[#EAEAEF] dark:border-[#26262E] p-5">
                  <p className="text-[12px] font-semibold text-[#0E4D3A] dark:text-[#34D399] mb-2">
                    Respuesta esperada
                  </p>
                  <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {currentItem.data.expectedAnswer}
                  </p>
                </div>

                {/* Grading Criteria Checklist */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <p className="text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      Criterios clave (marcá los que incluiste)
                    </p>
                    <span className="text-[12px] text-[#86868B] tabular-nums">
                      {Object.values(checkedCriteria).filter(Boolean).length} /{' '}
                      {currentItem.data.keyCriteria.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {currentItem.data.keyCriteria.map((criterion, idx) => {
                      const checked = Boolean(checkedCriteria[idx]);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => toggleCriterion(idx)}
                          className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${
                            checked
                              ? 'bg-[#F0FDF4] dark:bg-[#22C55E]/12 border-[#BBF7D0] dark:border-[#22C55E]/40 text-[#14532D] dark:text-[#BBF7D0]'
                              : 'bg-white dark:bg-[#18181D] border-[#ECECF0] dark:border-[#282830] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#D2D2D7] dark:hover:border-[#3E3E48]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              checked
                                ? 'bg-[#0E4D3A] dark:bg-[#1E8E68] border-[#0E4D3A] dark:border-[#1E8E68] text-white'
                                : 'bg-white dark:bg-[#141416] border-[#D2D2D7] dark:border-[#42424A]'
                            }`}
                          >
                            {checked && (
                              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                            )}
                          </span>
                          <span className="text-[14px] leading-[1.5]">
                            {criterion}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Honest Self-Evaluation */}
                <div>
                  <p className="text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
                    ¿Cómo te fue en esta pregunta?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <button
                      type="button"
                      disabled={selfEval !== null}
                      onClick={() => handleSelectSelfEval('knew')}
                      className={`px-4 py-3 rounded-2xl border text-[14px] font-medium transition-all flex items-center justify-center gap-2 ${
                        selfEval === 'knew'
                          ? 'bg-[#0E4D3A] dark:bg-[#1E8E68] border-[#0E4D3A] dark:border-[#1E8E68] text-white shadow-sm cursor-default'
                          : selfEval !== null
                            ? 'bg-white dark:bg-[#18181D] border-[#E5E5EA] dark:border-[#2C2C34] text-[#1D1D1F] dark:text-[#F5F5F7] opacity-50 cursor-default'
                            : 'bg-white dark:bg-[#18181D] border-[#E5E5EA] dark:border-[#2C2C34] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#0E4D3A]/50 dark:hover:border-[#2EB68B]/50 cursor-pointer'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Lo sabía
                    </button>

                    <button
                      type="button"
                      disabled={selfEval !== null}
                      onClick={() => handleSelectSelfEval('partial')}
                      className={`px-4 py-3 rounded-2xl border text-[14px] font-medium transition-all flex items-center justify-center gap-2 ${
                        selfEval === 'partial'
                          ? 'bg-[#D5A65E] border-[#D5A65E] text-[#1D1D1F] shadow-sm cursor-default'
                          : selfEval !== null
                            ? 'bg-white dark:bg-[#18181D] border-[#E5E5EA] dark:border-[#2C2C34] text-[#1D1D1F] dark:text-[#F5F5F7] opacity-50 cursor-default'
                            : 'bg-white dark:bg-[#18181D] border-[#E5E5EA] dark:border-[#2C2C34] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#D5A65E]/70 cursor-pointer'
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      Me faltó algo
                    </button>

                    <button
                      type="button"
                      disabled={selfEval !== null}
                      onClick={() => handleSelectSelfEval('missed')}
                      className={`px-4 py-3 rounded-2xl border text-[14px] font-medium transition-all flex items-center justify-center gap-2 ${
                        selfEval === 'missed'
                          ? 'bg-[#BE123C] dark:bg-[#E11D48] border-[#BE123C] dark:border-[#E11D48] text-white shadow-sm cursor-default'
                          : selfEval !== null
                            ? 'bg-white dark:bg-[#18181D] border-[#E5E5EA] dark:border-[#2C2C34] text-[#1D1D1F] dark:text-[#F5F5F7] opacity-50 cursor-default'
                            : 'bg-white dark:bg-[#18181D] border-[#E5E5EA] dark:border-[#2C2C34] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#E11D48]/50 cursor-pointer'
                      }`}
                    >
                      <HelpCircle className="w-4 h-4 shrink-0" />
                      No lo sabía
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Footer Continue Action */}
        <div className="mt-8 pt-6 border-t border-[#F0F0F2] dark:border-[#242429] flex items-center justify-between gap-4">
          <span className="text-[12px] text-[#86868B] hidden sm:inline">
            {currentItem.kind === 'mc'
              ? selectedOption !== null
                ? 'Presioná Enter para continuar'
                : `Elegí una opción o usá las teclas 1–${currentItem.data.options.length}`
              : !revealed
                ? 'Primero revisá la respuesta esperada'
                : selfEval === null
                  ? 'Seleccioná tu autoevaluación para avanzar'
                  : 'Listo para continuar'}
          </span>

          <button
            type="button"
            disabled={!isStepReady}
            onClick={handleNext}
            className={`ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              isStepReady
                ? 'bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] hover:bg-[#333336] dark:hover:bg-white cursor-pointer'
                : 'bg-[#F5F5F7] dark:bg-[#222228] text-[#AEAEB2] dark:text-[#636366] cursor-not-allowed'
            }`}
          >
            {currentIndex + 1 < questions.length
              ? 'Siguiente pregunta'
              : 'Ver resultados'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
