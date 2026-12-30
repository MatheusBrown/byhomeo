import {
  ArrowUpRight,
  BookOpen,
  Check,
  CheckSquare,
  ClipboardList,
  Dumbbell,
  Layers,
  MessageCircle,
  PenLine,
  Search,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  EraLabel,
  SITE_CONFIG,
  SUBJECTS,
  SubjectId,
  SyllabusTopicRow,
} from '../data/subjectsData';
import {
  GymMode,
  GymQuestionItem,
  GymQuizSession,
  GymSessionOutcome,
} from './GymQuizSession';
import {
  getFacultyQuestionCountForEra,
  getFacultyQuestionsForSubject,
  getFacultyQuestionsForTopic,
} from '../data/questions/facultyBank';
import { GymAuthControl } from './GymAuthControl';
import { GymRankingView } from './GymRankingView';

interface GymViewProps {
  initialSubject?: SubjectId;
  initialMode?: GymMode;
}

type QuestionCountOption = 5 | 10 | 15 | 'all';

const GYM_HISTORY_KEY = 'byhomeo_gym_history_v1';

const SUBJECT_VISUALS: Record<
  SubjectId,
  { lightImage: string; darkImage: string; imageAlt: string; shortBio: string }
> = {
  fisiologia: {
    lightImage: '/src/assets/images/holo_fisiologia_heart_1798403607045.jpg',
    darkImage:
      '/src/assets/images/holo_dark_fisiologia_heart_1798404659163.jpg',
    imageAlt:
      'Holograma translúcido minimalista de corazón anatómico para Fisiología',
    shortBio: 'Guyton 15.ª ed.',
  },
  bioquimica: {
    lightImage: '/src/assets/images/holo_bioquimica_dna_1798403607860.jpg',
    darkImage: '/src/assets/images/holo_dark_bioquimica_dna_1798404658609.jpg',
    imageAlt:
      'Holograma translúcido minimalista de doble hélice de ADN para Bioquímica',
    shortBio: 'Harper 29.ª ed.',
  },
  inmunologia: {
    lightImage: '/src/assets/images/holo_inmunologia_antibody_1798403609797.jpg',
    darkImage:
      '/src/assets/images/holo_dark_inmunologia_antibody_1798404660774.jpg',
    imageAlt:
      'Holograma translúcido minimalista de anticuerpo molecular para Inmunología',
    shortBio: 'Abbas 10.ª ed.',
  },
};

const SUBJECT_ORDER: SubjectId[] = ['fisiologia', 'bioquimica', 'inmunologia'];

const MODE_OPTIONS: {
  id: GymMode;
  title: string;
  subtitle: string;
  icon: typeof CheckSquare;
}[] = [
  {
    id: 'mc',
    title: 'Multiple Choice',
    subtitle: 'Opciones con corrección inmediata y concepto clave.',
    icon: CheckSquare,
  },
  {
    id: 'written',
    title: 'Respuesta escrita',
    subtitle: 'Desarrollá tu respuesta, verificá criterios y autoevaluá.',
    icon: PenLine,
  },
  {
    id: 'mixed',
    title: 'Mixto',
    subtitle: 'Intercala choice y preguntas de desarrollo escrito.',
    icon: Layers,
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function getTopics(subjectId: SubjectId): SyllabusTopicRow[] {
  return SUBJECTS[subjectId].rows.filter(
    (row): row is SyllabusTopicRow => row.kind === 'topic'
  );
}

function getQuestionCountForTopic(
  subjectId: SubjectId,
  topic: SyllabusTopicRow,
  mode: GymMode
): number {
  const facultyCount = getFacultyQuestionsForTopic(
    subjectId,
    topic.id,
    mode
  ).length;
  if (mode === 'mc') return facultyCount + topic.multipleChoice.length;
  if (mode === 'written') return facultyCount + topic.oralQuestions.length;
  return (
    facultyCount + topic.multipleChoice.length + topic.oralQuestions.length
  );
}

function loadHistory(): GymSessionOutcome[] {
  try {
    const raw = window.localStorage.getItem(GYM_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GymSessionOutcome[]) : [];
  } catch {
    return [];
  }
}

export function GymView({
  initialSubject = 'fisiologia',
  initialMode = 'mixed',
}: GymViewProps) {
  const [gymTab, setGymTab] = useState<'train' | 'ranking'>('train');
  const [selectedSubject, setSelectedSubject] =
    useState<SubjectId>(initialSubject);
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>(() =>
    getTopics(initialSubject)
      .filter((t) => getQuestionCountForTopic(initialSubject, t, 'mixed') > 0)
      .slice(0, 5)
      .map((t) => t.id)
  );
  const [eraFilter, setEraFilter] = useState<'ALL' | EraLabel>('ALL');
  const [topicSearch, setTopicSearch] = useState('');
  const [mode, setMode] = useState<GymMode>(initialMode);
  const [questionCount, setQuestionCount] = useState<QuestionCountOption>(10);

  const [activeSessionQuestions, setActiveSessionQuestions] = useState<
    GymQuestionItem[] | null
  >(null);
  const [sessionNonce, setSessionNonce] = useState(0);
  const [history, setHistory] = useState<GymSessionOutcome[]>(() =>
    loadHistory()
  );

  // Sync if user picks a shortcut from the Gym hover mega-menu
  useEffect(() => {
    setSelectedSubject(initialSubject);
    setEraFilter('ALL');
    setTopicSearch('');
    setActiveSessionQuestions(null);
    setGymTab('train');
    const defaultIds = getTopics(initialSubject)
      .filter((t) => getQuestionCountForTopic(initialSubject, t, 'mixed') > 0)
      .slice(0, 5)
      .map((t) => t.id);
    setSelectedTopicIds(defaultIds);
  }, [initialSubject]);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const subject = SUBJECTS[selectedSubject];
  const subjectTopics = useMemo(
    () => getTopics(selectedSubject),
    [selectedSubject]
  );

  const availableEras = useMemo(() => {
    const set = new Set<EraLabel>();
    subjectTopics.forEach((t) => set.add(t.era));
    return (['ERA 1', 'ERA 2', 'ERA 3'] as EraLabel[]).filter((e) =>
      set.has(e)
    );
  }, [subjectTopics]);

  const subjectStats = useMemo(() => {
    return SUBJECT_ORDER.reduce(
      (acc, id) => {
        const topics = getTopics(id);
        const facultyQuestions = getFacultyQuestionsForSubject(id);
        const facultyMc = facultyQuestions.filter((q) => q.kind === 'mc').length;
        const facultyWritten = facultyQuestions.filter(
          (q) => q.kind === 'written'
        ).length;
        const mcTotal =
          topics.reduce((s, t) => s + t.multipleChoice.length, 0) + facultyMc;
        const oralTotal =
          topics.reduce((s, t) => s + t.oralQuestions.length, 0) +
          facultyWritten;
        acc[id] = {
          topicsCount: topics.length,
          mcTotal,
          oralTotal,
          totalQuestions: mcTotal + oralTotal,
          facultyCount: facultyQuestions.length,
        };
        return acc;
      },
      {} as Record<
        SubjectId,
        {
          topicsCount: number;
          mcTotal: number;
          oralTotal: number;
          totalQuestions: number;
          facultyCount: number;
        }
      >
    );
  }, []);

  const filteredTopics = useMemo(() => {
    const q = normalizeSearch(topicSearch.trim());
    return subjectTopics.filter((topic) => {
      if (eraFilter !== 'ALL' && topic.era !== eraFilter) return false;
      if (!q) return true;
      return normalizeSearch(`${topic.title} ${topic.era} ${topic.tag}`).includes(
        q
      );
    });
  }, [subjectTopics, eraFilter, topicSearch]);

  const selectedTopics = useMemo(
    () => subjectTopics.filter((t) => selectedTopicIds.includes(t.id)),
    [subjectTopics, selectedTopicIds]
  );

  // Full candidate pool based on selected topics + selected modality
  const questionPool = useMemo<GymQuestionItem[]>(() => {
    const pool: GymQuestionItem[] = [];
    selectedTopics.forEach((topic) => {
      const facultyForTopic = getFacultyQuestionsForTopic(
        selectedSubject,
        topic.id,
        mode
      );
      facultyForTopic.forEach((fq) => {
        if (fq.kind === 'mc') {
          pool.push({
            kind: 'mc',
            uid: `faculty-mc-${topic.id}-${fq.data.id}`,
            topic,
            data: fq.data,
            isFacultyExam: true,
            facultyEra: fq.era,
            facultySource: fq.source,
            needsGraphReview: fq.needsGraphReview,
          });
        } else {
          pool.push({
            kind: 'written',
            uid: `faculty-written-${topic.id}-${fq.data.id}`,
            topic,
            data: fq.data,
            isFacultyExam: true,
            facultyEra: fq.era,
            facultySource: fq.source,
          });
        }
      });

      if (mode === 'mc' || mode === 'mixed') {
        topic.multipleChoice.forEach((q) => {
          pool.push({
            kind: 'mc',
            uid: `mc-${topic.id}-${q.id}`,
            topic,
            data: q,
            isFacultyExam: false,
          });
        });
      }
      if (mode === 'written' || mode === 'mixed') {
        topic.oralQuestions.forEach((q) => {
          pool.push({
            kind: 'written',
            uid: `written-${topic.id}-${q.id}`,
            topic,
            data: q,
            isFacultyExam: false,
          });
        });
      }
    });
    return pool;
  }, [selectedSubject, selectedTopics, mode]);

  // Distribution of questions per ERA for the subtle ProHealth-inspired bar chart
  const eraBars = useMemo(() => {
    return availableEras.map((era) => {
      const eraTopics = subjectTopics.filter((t) => t.era === era);
      const selectedInEra = eraTopics.filter((t) =>
        selectedTopicIds.includes(t.id)
      ).length;
      const totalInEra = eraTopics.length;
      const questionsInEra = eraTopics.reduce(
        (sum, t) => sum + getQuestionCountForTopic(selectedSubject, t, mode),
        0
      );
      return {
        era,
        label: era.replace('ERA ', '') + '° ERA',
        selectedInEra,
        totalInEra,
        questionsInEra,
        ratio: totalInEra > 0 ? selectedInEra / totalInEra : 0,
      };
    });
  }, [availableEras, subjectTopics, selectedTopicIds, selectedSubject, mode]);

  const handleSwitchSubject = (nextId: SubjectId) => {
    setSelectedSubject(nextId);
    setEraFilter('ALL');
    setTopicSearch('');
    const topics = getTopics(nextId);
    const withQuestions = topics.filter(
      (t) => getQuestionCountForTopic(nextId, t, 'mixed') > 0
    );
    setSelectedTopicIds(withQuestions.slice(0, 5).map((t) => t.id));
  };

  const handleToggleTopic = (topicId: string) => {
    setSelectedTopicIds((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  };

  const handleSelectAllVisible = () => {
    const visibleIds = filteredTopics.map((t) => t.id);
    setSelectedTopicIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
  };

  const handleClearSelection = () => {
    setSelectedTopicIds([]);
  };

  const effectiveQuestionCount =
    questionCount === 'all'
      ? questionPool.length
      : Math.min(questionCount, questionPool.length);

  const buildSessionQuestions = (): GymQuestionItem[] => {
    if (questionPool.length === 0) return [];
    const targetCount =
      questionCount === 'all'
        ? questionPool.length
        : Math.min(questionCount, questionPool.length);

    const orderPool = (items: GymQuestionItem[]): GymQuestionItem[] => {
      if (mode === 'mixed') {
        const mcs = shuffleArray(items.filter((q) => q.kind === 'mc'));
        const writtens = shuffleArray(items.filter((q) => q.kind === 'written'));
        const interleaved: GymQuestionItem[] = [];
        const maxLen = Math.max(mcs.length, writtens.length);
        for (let i = 0; i < maxLen; i += 1) {
          if (i < mcs.length) interleaved.push(mcs[i]);
          if (i < writtens.length) interleaved.push(writtens[i]);
        }
        return interleaved;
      }
      return shuffleArray(items);
    };

    const facultyPool = questionPool.filter((q) => q.isFacultyExam);
    const fallbackPool = questionPool.filter((q) => !q.isFacultyExam);

    return [...orderPool(facultyPool), ...orderPool(fallbackPool)].slice(
      0,
      targetCount
    );
  };

  const handleStartTraining = () => {
    const nextQuestions = buildSessionQuestions();
    if (nextQuestions.length === 0) return;
    setSessionNonce((n) => n + 1);
    setActiveSessionQuestions(nextQuestions);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSessionComplete = (outcome: GymSessionOutcome) => {
    setHistory((prev) => {
      const updated = [outcome, ...prev].slice(0, 20);
      try {
        window.localStorage.setItem(GYM_HISTORY_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  // Active Quiz Session Screen
  if (activeSessionQuestions) {
    return (
      <GymQuizSession
        key={`gym-session-${sessionNonce}`}
        subject={subject}
        mode={mode}
        questions={activeSessionQuestions}
        onBackToBuilder={() => setActiveSessionQuestions(null)}
        onRestartSameConfig={handleStartTraining}
        onSessionComplete={handleSessionComplete}
      />
    );
  }

  // Coverage gauge math (inspired by ProHealth circular ring)
  const coveragePercent =
    subjectTopics.length > 0
      ? Math.round((selectedTopicIds.length / subjectTopics.length) * 100)
      : 0;
  const gaugeRadius = 24;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeOffset =
    gaugeCircumference - (coveragePercent / 100) * gaugeCircumference;

  const subjectHistory = history.filter((h) => h.subjectId === selectedSubject);
  const avgSubjectAccuracy =
    subjectHistory.length > 0
      ? Math.round(
          subjectHistory.reduce((s, h) => s + h.accuracyPercent, 0) /
            subjectHistory.length
        )
      : null;

  const currentSubjectHasBank = subjectStats[selectedSubject].totalQuestions > 0;
  const canStart = effectiveQuestionCount > 0;

  return (
    <div className="w-full bg-[#F7F8FA] dark:bg-[#0A0A0C] transition-colors duration-200 animate-subtle-fade">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16 sm:pb-24">
        {/* ===================== 1. LANDING PAGE HEADER (HERO) ===================== */}
        <header className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-[12px] font-medium text-[#0E4D3A] dark:text-[#2EB68B] tracking-[0.02em] mb-3">
            {SITE_CONFIG.brandName} · Entrenamiento Activo
          </p>
          <h1
            className="text-[36px] sm:text-[48px] font-semibold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Gym de Estudio.
          </h1>
          <p className="text-[16px] sm:text-[18px] text-[#6E6E73] dark:text-[#A1A1A6] leading-[1.55] mt-3.5 max-w-xl mx-auto">
            Armá sesiones de práctica a tu medida eligiendo únicamente los temas
            que ya estudiaste, combinando multiple choice y respuesta escrita.
          </p>

          {/* Clean unboxed typographic strip */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-[#6E6E73] dark:text-[#8E8E93]">
            <span>Por materia</span>
            <span aria-hidden="true" className="text-[#D5A65E]">
              ·
            </span>
            <span>Temas a elección</span>
            <span aria-hidden="true" className="text-[#D5A65E]">
              ·
            </span>
            <span>Escrita + Choice</span>
          </div>

          {/* View toggle (Entrenar / Ranking) + Google Sign-In control */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <div
              role="tablist"
              aria-label="Secciones del Gym"
              className="inline-flex items-center p-1 rounded-full bg-white dark:bg-[#141716] border border-black/[0.07] dark:border-white/[0.10] shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={gymTab === 'train'}
                onClick={() => setGymTab('train')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                  gymTab === 'train'
                    ? 'bg-[#0E4D3A] dark:bg-[#2EB68B] text-white dark:text-[#071A13] shadow-xs'
                    : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]'
                }`}
              >
                <Dumbbell className="w-3.5 h-3.5" />
                Entrenar
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={gymTab === 'ranking'}
                onClick={() => setGymTab('ranking')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                  gymTab === 'ranking'
                    ? 'bg-[#0E4D3A] dark:bg-[#2EB68B] text-white dark:text-[#071A13] shadow-xs'
                    : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]'
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                Ranking
              </button>
            </div>

            <GymAuthControl />
          </div>
        </header>

        {/* ===================== 2. PROHEALTH-INSPIRED BENTO WORKSPACE OR RANKING ===================== */}
        {gymTab === 'ranking' ? (
          <GymRankingView onStartTraining={() => setGymTab('train')} />
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN (4 cols): Minimalist Translucent Hologram Specimen Panel */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#F8FAFD] via-[#F0F5F9] to-[#E8F0F6] dark:from-[#070B0E] dark:via-[#0A1216] dark:to-[#06090C] border border-white/90 dark:border-white/[0.09] ring-1 ring-[#0E4D3A]/[0.08] dark:ring-[#2EB68B]/[0.16] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_28px_60px_-34px_rgba(14,77,58,0.18)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_28px_64px_-28px_rgba(0,0,0,0.85)] transition-colors duration-200">
              {/* Ethereal Radial Hologram Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle,rgba(14,77,58,0.08)_0%,rgba(130,196,214,0.10)_42%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(46,182,139,0.16)_0%,rgba(120,190,220,0.08)_44%,transparent_72%)] blur-xl" />

                {/* Minimalist Architectural Neural/Signal Vector Traces */}
                <svg
                  viewBox="0 0 360 440"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full opacity-75 dark:opacity-55"
                  preserveAspectRatio="xMidYMid slice"
                >
                  {/* Delicate concentric holographic projection rings */}
                  <circle
                    cx="180"
                    cy="210"
                    r="116"
                    className="stroke-[#0E4D3A]/[0.11] dark:stroke-[#2EB68B]/[0.18]"
                    strokeWidth="0.75"
                    strokeDasharray="2 5"
                  />
                  <circle
                    cx="180"
                    cy="210"
                    r="86"
                    className="stroke-[#5B8FA8]/[0.14] dark:stroke-[#7EC4DB]/[0.16]"
                    strokeWidth="0.65"
                  />

                  {/* Delicate lateral flowing signal lines (inspired by reference diagram) */}
                  <path
                    d="M-8 175 C 46 175, 62 195, 108 195"
                    className="stroke-[#5B8FA8]/[0.24] dark:stroke-[#7EC4DB]/[0.24]"
                    strokeWidth="0.75"
                  />
                  <path
                    d="M-8 205 C 40 205, 68 210, 96 210"
                    className="stroke-[#0E4D3A]/[0.18] dark:stroke-[#2EB68B]/[0.25]"
                    strokeWidth="0.75"
                  />
                  <path
                    d="M-8 236 C 48 236, 66 225, 106 225"
                    className="stroke-[#5B8FA8]/[0.20] dark:stroke-[#7EC4DB]/[0.20]"
                    strokeWidth="0.75"
                  />
                  <path
                    d="M252 195 C 296 195, 314 178, 368 178"
                    className="stroke-[#5B8FA8]/[0.24] dark:stroke-[#7EC4DB]/[0.24]"
                    strokeWidth="0.75"
                  />
                  <path
                    d="M264 212 C 304 212, 322 212, 368 212"
                    className="stroke-[#0E4D3A]/[0.18] dark:stroke-[#2EB68B]/[0.25]"
                    strokeWidth="0.75"
                  />
                  <path
                    d="M254 228 C 296 228, 316 244, 368 244"
                    className="stroke-[#5B8FA8]/[0.20] dark:stroke-[#7EC4DB]/[0.20]"
                    strokeWidth="0.75"
                  />

                  {/* Quiet geometric node dots */}
                  <circle
                    cx="108"
                    cy="195"
                    r="2"
                    className="fill-[#0E4D3A]/35 dark:fill-[#2EB68B]/60"
                  />
                  <circle
                    cx="252"
                    cy="195"
                    r="2"
                    className="fill-[#5B8FA8]/45 dark:fill-[#7EC4DB]/60"
                  />
                  <circle
                    cx="264"
                    cy="212"
                    r="1.75"
                    fill="#D5A65E"
                    fillOpacity="0.75"
                  />
                  <circle
                    cx="96"
                    cy="210"
                    r="1.75"
                    fill="#D5A65E"
                    fillOpacity="0.7"
                  />
                  <circle
                    cx="180"
                    cy="94"
                    r="1.5"
                    className="fill-[#0E4D3A]/30 dark:fill-[#2EB68B]/50"
                  />
                  <circle
                    cx="180"
                    cy="326"
                    r="1.5"
                    className="fill-[#5B8FA8]/35 dark:fill-[#7EC4DB]/45"
                  />
                </svg>

                {/* Whisper-quiet vertical glass light sweep */}
                <div className="animate-holo-scan absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-white/45 dark:via-[#2EB68B]/[0.07] to-transparent" />
              </div>

              {/* Top Header Row: Subject Identity + Translucent Circular Gauge */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.04em] text-[#5B7280] dark:text-[#7E9BA8]">
                    Materia activa
                  </p>
                  <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#162228] dark:text-[#F2F7FA] leading-tight mt-0.5">
                    {subject.name}
                  </h2>
                  <p className="text-[12px] text-[#5E6E78] dark:text-[#94A6B2] mt-0.5">
                    {SUBJECT_VISUALS[selectedSubject].shortBio}
                  </p>
                </div>

                {/* Frosted Holographic Coverage Ring */}
                <div
                  className="relative w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-white/55 dark:bg-white/[0.04] backdrop-blur-md border border-white/80 dark:border-white/[0.09] shadow-xs"
                  title={`${coveragePercent}% de temas seleccionados`}
                >
                  <svg
                    className="w-full h-full -rotate-90"
                    viewBox="0 0 60 60"
                    aria-hidden="true"
                  >
                    <circle
                      cx="30"
                      cy="30"
                      r={gaugeRadius}
                      strokeWidth="4.5"
                      fill="none"
                      className="stroke-[#D9E4EC]/75 dark:stroke-white/[0.10]"
                    />
                    <circle
                      cx="30"
                      cy="30"
                      r={gaugeRadius}
                      strokeWidth="4.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={gaugeCircumference}
                      strokeDashoffset={gaugeOffset}
                      className="stroke-[#0E4D3A] dark:stroke-[#2EB68B] transition-all duration-500 ease-out"
                    />
                  </svg>
                  <span className="absolute text-[13px] font-semibold text-[#162228] dark:text-[#F2F7FA] tabular-nums">
                    {coveragePercent}%
                  </span>
                </div>
              </div>

              {/* Translucent Crystal Hologram Stage (no z-10 so blend modes composite directly over card backdrop) */}
              <div className="relative my-5 py-4 flex items-center justify-center">
                {/* Soft floor hologram reflection ellipse */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 w-[136px] h-[16px] rounded-full bg-[radial-gradient(ellipse,rgba(14,77,58,0.16)_0%,rgba(91,143,168,0.10)_50%,transparent_75%)] dark:bg-[radial-gradient(ellipse,rgba(52,211,153,0.34)_0%,rgba(148,230,240,0.16)_52%,transparent_78%)] blur-[5px]"
                />

                <div className="relative w-[220px] h-[220px] sm:w-[242px] sm:h-[242px] flex items-center justify-center animate-holo-drift mix-blend-multiply dark:mix-blend-screen">
                  {/* Light mode alabaster-ice translucent hologram */}
                  <img
                    key={`light-${selectedSubject}`}
                    src={SUBJECT_VISUALS[selectedSubject].lightImage}
                    alt={SUBJECT_VISUALS[selectedSubject].imageAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="block dark:hidden w-full h-full object-contain select-none contrast-[1.06] saturate-[1.05] transition-opacity duration-300"
                    style={{
                      maskImage:
                        'radial-gradient(closest-side, black 64%, transparent 100%)',
                      WebkitMaskImage:
                        'radial-gradient(closest-side, black 64%, transparent 100%)',
                    }}
                  />

                  {/* Dark mode luminous frost-white & emerald-teal crystal hologram */}
                  <img
                    key={`dark-${selectedSubject}`}
                    src={SUBJECT_VISUALS[selectedSubject].darkImage}
                    alt={SUBJECT_VISUALS[selectedSubject].imageAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="hidden dark:block w-full h-full object-contain select-none brightness-[1.08] contrast-[1.06] transition-opacity duration-300"
                    style={{
                      maskImage:
                        'radial-gradient(closest-side, black 72%, transparent 100%)',
                      WebkitMaskImage:
                        'radial-gradient(closest-side, black 72%, transparent 100%)',
                    }}
                  />
                </div>

                {/* Floating Translucent Glass Callout Top-Left */}
                <div className="absolute left-0 top-2 rounded-2xl bg-white/65 dark:bg-white/[0.06] backdrop-blur-xl border border-white/85 dark:border-white/[0.11] px-3.5 py-2 shadow-[0_8px_24px_-12px_rgba(14,77,58,0.18)]">
                  <p className="text-[10px] text-[#5E6E78] dark:text-[#94A6B2]">
                    Temas elegidos
                  </p>
                  <p className="text-[15px] font-semibold text-[#162228] dark:text-[#F2F7FA] tabular-nums leading-tight mt-0.5">
                    {selectedTopicIds.length}{' '}
                    <span className="text-[12px] font-normal text-[#6E7E88] dark:text-[#8A9BA6]">
                      / {subjectTopics.length}
                    </span>
                  </p>
                </div>

                {/* Floating Translucent Glass Callout Bottom-Right */}
                <div className="absolute right-0 bottom-1 rounded-2xl bg-[#11201C]/82 dark:bg-white/[0.08] backdrop-blur-xl border border-white/25 dark:border-white/[0.14] text-white px-3.5 py-2.5 shadow-[0_12px_28px_-14px_rgba(14,77,58,0.45)]">
                  <p className="text-[10px] text-white/70">Banco disponible</p>
                  <p className="text-[15px] font-semibold tabular-nums leading-tight mt-0.5 flex items-center gap-1.5">
                    <span>{questionPool.length}</span>
                    <span className="text-[11px] font-normal text-[#D5A65E]">
                      {questionPool.length === 1 ? 'pregunta' : 'preguntas'}
                    </span>
                  </p>
                </div>
              </div>

              {/* Frosted ERA Coverage Telemetry */}
              <div className="relative z-10 pt-4 border-t border-[#0E4D3A]/[0.08] dark:border-white/[0.08]">
                <div className="flex items-center justify-between text-[12px] mb-3">
                  <span className="text-[#54646E] dark:text-[#9EB0BC] font-medium">
                    Cobertura por ERA
                  </span>
                  {avgSubjectAccuracy !== null ? (
                    <span className="text-[#0E4D3A] dark:text-[#34D399] font-medium tabular-nums">
                      Promedio {avgSubjectAccuracy}%
                    </span>
                  ) : (
                    <span className="text-[#6E7E88] dark:text-[#8A9BA6] tabular-nums">
                      {subjectStats[selectedSubject].totalQuestions} en banco
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {eraBars.map((bar) => (
                    <div
                      key={bar.era}
                      className="rounded-2xl bg-white/60 dark:bg-white/[0.04] backdrop-blur-md border border-white/80 dark:border-white/[0.08] px-3 py-2.5"
                    >
                      <p className="text-[11px] text-[#64747E] dark:text-[#8E9FA9]">
                        {bar.label}
                      </p>
                      <p className="text-[14px] font-semibold text-[#162228] dark:text-[#F2F7FA] tabular-nums mt-0.5">
                        {bar.selectedInEra}
                        <span className="text-[11px] font-normal text-[#6E7E88] dark:text-[#8696A0]">
                          /{bar.totalInEra}
                        </span>
                      </p>
                      <div className="mt-2 h-1 w-full rounded-full bg-[#DCE6EE] dark:bg-white/[0.10] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#0E4D3A] dark:bg-[#2EB68B] transition-all duration-300"
                          style={{
                            width: `${Math.round(bar.ratio * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Subtle Printed Study Guide Card */}
            <div className="rounded-[24px] bg-white dark:bg-[#141416] border border-[#EAEAEF] dark:border-[#242429] p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#0E4D3A]/10 dark:bg-[#2EB68B]/15 text-[#0E4D3A] dark:text-[#2EB68B] flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                    Apostillas de {subject.name}
                  </p>
                  <p className="text-[11px] text-[#86868B] truncate">
                    Impresas · Disponibles en la facultad
                  </p>
                </div>
              </div>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consultar apostillas impresas de ${subject.name} por WhatsApp`}
                className="w-9 h-9 rounded-full bg-[#F5F5F7] dark:bg-[#1F1F26] hover:bg-[#0E4D3A] hover:text-white dark:hover:bg-[#1E8E68] text-[#1D1D1F] dark:text-[#F5F5F7] flex items-center justify-center shrink-0 transition-colors"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </aside>

          {/* RIGHT COLUMN (8 cols): 4-Step Custom Training Builder */}
          <div className="lg:col-span-8 space-y-5">
            {/* ===== STEP 1: ELEGIR MATERIA ===== */}
            <section
              aria-labelledby="gym-step-1"
              className="rounded-[28px] bg-white dark:bg-[#141416] border border-[#EAEAEF] dark:border-[#242429] p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-3 mb-4">
                <h2
                  id="gym-step-1"
                  className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7]"
                >
                  <span className="text-[#D5A65E] mr-2 tabular-nums">01.</span>
                  Elegir materia
                </h2>
                <span className="text-[12px] text-[#86868B]">
                  3 materias disponibles
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SUBJECT_ORDER.map((id) => {
                  const s = SUBJECTS[id];
                  const stats = subjectStats[id];
                  const active = selectedSubject === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSwitchSubject(id)}
                      aria-pressed={active}
                      className={`text-left rounded-[20px] p-4 border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A]/35 ${
                        active
                          ? 'bg-[#0E4D3A]/[0.05] dark:bg-[#2EB68B]/[0.10] border-[#0E4D3A] dark:border-[#2EB68B]'
                          : 'bg-[#FAFAFC] dark:bg-[#18181D] border-[#ECECF0] dark:border-[#26262E] hover:border-[#C8C8D0] dark:hover:border-[#3A3A44]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {s.name}
                        </span>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                            active
                              ? 'bg-[#0E4D3A] dark:bg-[#2EB68B] text-white dark:text-[#0A0A0C]'
                              : 'border border-[#D2D2D7] dark:border-[#3E3E48]'
                          }`}
                        >
                          {active && (
                            <Check className="w-3 h-3" strokeWidth={2.75} />
                          )}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#6E6E73] dark:text-[#A1A1A6] mt-1.5 tabular-nums">
                        {stats.topicsCount} temas ·{' '}
                        {stats.totalQuestions > 0
                          ? `${stats.totalQuestions} preg.`
                          : 'En carga'}
                      </p>
                      {stats.facultyCount > 0 && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0E4D3A] dark:text-[#34D399] tabular-nums">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#D5A65E] shrink-0"
                            aria-hidden="true"
                          />
                          Examen real · {stats.facultyCount}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* ===== STEP 2: ELEGIR TEMAS ESTUDIADOS ===== */}
            <section
              aria-labelledby="gym-step-2"
              className="rounded-[28px] bg-white dark:bg-[#141416] border border-[#EAEAEF] dark:border-[#242429] p-6 sm:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h2
                    id="gym-step-2"
                    className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7]"
                  >
                    <span className="text-[#D5A65E] mr-2 tabular-nums">02.</span>
                    Elegir temas estudiados
                  </h2>
                  <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                    Marcá solo los temas que ya repasaste — podés elegir desde 1
                    tema puntual.
                  </p>
                </div>

                {/* Quick Actions: Seleccionar todos / Limpiar */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleSelectAllVisible}
                    className="px-3.5 py-1.5 rounded-full text-[12px] font-medium bg-[#F5F5F7] dark:bg-[#1F1F26] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-[#EAEAEF] dark:hover:bg-[#2A2A34] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Seleccionar todos
                  </button>
                  <button
                    type="button"
                    onClick={handleClearSelection}
                    disabled={selectedTopicIds.length === 0}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[12px] font-medium border border-[#EAEAEF] dark:border-[#2A2A32] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Trash2 className="w-3 h-3" />
                    Limpiar
                  </button>
                </div>
              </div>

              {/* Filter Toolbar: ERA tabs + Search pill (inspired by ProHealth top search capsule) */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div
                  role="tablist"
                  aria-label="Filtrar temas por ERA"
                  className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F5F5F7] dark:bg-[#1B1B20] self-start"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={eraFilter === 'ALL'}
                    onClick={() => setEraFilter('ALL')}
                    className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      eraFilter === 'ALL'
                        ? 'bg-white dark:bg-[#2A2A32] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-xs'
                        : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]'
                    }`}
                  >
                    Todas
                  </button>
                  {availableEras.map((era) => {
                    const hasFacultyEra =
                      getFacultyQuestionCountForEra(selectedSubject, era, mode) >
                      0;
                    return (
                      <button
                        key={era}
                        type="button"
                        role="tab"
                        aria-selected={eraFilter === era}
                        onClick={() => setEraFilter(era)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          eraFilter === era
                            ? 'bg-white dark:bg-[#2A2A32] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-xs'
                            : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]'
                        }`}
                      >
                        {era}
                        {hasFacultyEra && (
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#D5A65E]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Search Input */}
                <div className="relative flex-1 sm:max-w-[240px]">
                  <Search
                    className="w-3.5 h-3.5 text-[#86868B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={topicSearch}
                    onChange={(e) => setTopicSearch(e.target.value)}
                    placeholder="Filtrar temas..."
                    aria-label="Filtrar temas por nombre"
                    className="w-full pl-9 pr-8 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-[#1B1B20] border border-transparent focus:border-[#0E4D3A]/40 dark:focus:border-[#2EB68B]/50 focus:bg-white dark:focus:bg-[#1F1F26] text-[13px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none transition-colors"
                  />
                  {topicSearch && (
                    <button
                      type="button"
                      onClick={() => setTopicSearch('')}
                      aria-label="Borrar filtro"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Notice if selected subject has no questions yet (e.g., Bioquímica blank syllabus) */}
              {!currentSubjectHasBank && (
                <div className="mb-4 rounded-2xl bg-[#FBF8F1] dark:bg-[#D5A65E]/10 border border-[#EEDDBB] dark:border-[#D5A65E]/30 px-4 py-3 text-[13px] text-[#7A581B] dark:text-[#E8C589]">
                  Los contenidos y preguntas de <strong>{subject.name}</strong>{' '}
                  están en carga. Podés seleccionar los temas del programa o
                  entrenar ahora mismo con{' '}
                  <button
                    type="button"
                    onClick={() => handleSwitchSubject('fisiologia')}
                    className="underline font-semibold cursor-pointer hover:opacity-80"
                  >
                    Fisiología
                  </button>{' '}
                  o{' '}
                  <button
                    type="button"
                    onClick={() => handleSwitchSubject('inmunologia')}
                    className="underline font-semibold cursor-pointer hover:opacity-80"
                  >
                    Inmunología
                  </button>
                  .
                </div>
              )}

              {currentSubjectHasBank &&
                eraFilter !== 'ALL' &&
                filteredTopics.length > 0 &&
                filteredTopics.every(
                  (t) =>
                    getQuestionCountForTopic(selectedSubject, t, mode) === 0
                ) && (
                  <div className="mb-4 px-4 py-3 rounded-2xl bg-[#F5F5F7] dark:bg-[#1A1A20] border border-[#E5E5EA] dark:border-[#2C2C34] flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#6E6E73] dark:text-[#A1A1A6]">
                    <span>
                      El banco de {eraFilter} de {subject.name} todavía está en
                      carga.
                    </span>
                    <div className="flex items-center gap-2">
                      {availableEras.includes('ERA 1') && (
                        <button
                          type="button"
                          onClick={() => setEraFilter('ERA 1')}
                          className="font-medium text-[#0E4D3A] dark:text-[#34D399] hover:underline cursor-pointer"
                        >
                          Ver ERA 1
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setEraFilter('ALL')}
                        className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:underline cursor-pointer"
                      >
                        Ver todas
                      </button>
                    </div>
                  </div>
                )}

              {currentSubjectHasBank &&
                mode === 'written' &&
                questionPool.length === 0 &&
                subjectStats[selectedSubject].mcTotal > 0 && (
                  <div className="mb-4 px-4 py-3 rounded-2xl bg-[#F5F5F7] dark:bg-[#1A1A20] border border-[#E5E5EA] dark:border-[#2C2C34] flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#6E6E73] dark:text-[#A1A1A6]">
                    <span>
                      {subject.name} tiene banco de Multiple Choice disponible
                      para practicar.
                    </span>
                    <button
                      type="button"
                      onClick={() => setMode('mc')}
                      className="font-medium text-[#0E4D3A] dark:text-[#34D399] hover:underline cursor-pointer"
                    >
                      Cambiar a Multiple Choice
                    </button>
                  </div>
                )}

              {/* Interactive Multi-Select Topic Pills */}
              <div className="max-h-[280px] overflow-y-auto pr-1 -mr-1">
                {filteredTopics.length === 0 ? (
                  <p className="py-8 text-center text-[13px] text-[#86868B]">
                    No encontramos temas que coincidan con “{topicSearch}”.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {filteredTopics.map((topic) => {
                      const isSelected = selectedTopicIds.includes(topic.id);
                      const qCount = getQuestionCountForTopic(
                        selectedSubject,
                        topic,
                        mode
                      );
                      const hasFacultyForTopic =
                        getFacultyQuestionsForTopic(
                          selectedSubject,
                          topic.id,
                          mode
                        ).length > 0;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => handleToggleTopic(topic.id)}
                          aria-pressed={isSelected}
                          className={`group inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-[13px] transition-all duration-150 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A]/35 ${
                            isSelected
                              ? 'bg-[#0E4D3A] dark:bg-[#1E8E68] border-[#0E4D3A] dark:border-[#1E8E68] text-white shadow-xs'
                              : 'bg-[#FAFAFC] dark:bg-[#18181D] border-[#ECECF0] dark:border-[#282830] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#0E4D3A]/45 dark:hover:border-[#2EB68B]/45'
                          }`}
                        >
                          <span aria-hidden="true" className="text-[14px] leading-none">
                            {topic.emoji}
                          </span>
                          <span className="font-medium leading-tight">
                            {topic.title}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] tabular-nums ${
                              isSelected
                                ? 'text-white/75'
                                : 'text-[#86868B]'
                            }`}
                          >
                            {hasFacultyForTopic && (
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#D5A65E] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {topic.era.replace('ERA ', '')}°
                            {qCount > 0 ? ` · ${qCount}` : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>

            {/* ===== STEP 3: ELEGIR MODALIDAD ===== */}
            <section
              aria-labelledby="gym-step-3"
              className="rounded-[28px] bg-white dark:bg-[#141416] border border-[#EAEAEF] dark:border-[#242429] p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-3 mb-4">
                <h2
                  id="gym-step-3"
                  className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7]"
                >
                  <span className="text-[#D5A65E] mr-2 tabular-nums">03.</span>
                  Elegir modalidad
                </h2>
                <span className="text-[12px] text-[#86868B]">
                  Formato de práctica
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {MODE_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const active = mode === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setMode(option.id)}
                      aria-pressed={active}
                      className={`text-left rounded-[20px] p-4 border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A]/35 ${
                        active
                          ? 'bg-[#0E4D3A]/[0.05] dark:bg-[#2EB68B]/[0.10] border-[#0E4D3A] dark:border-[#2EB68B]'
                          : 'bg-[#FAFAFC] dark:bg-[#18181D] border-[#ECECF0] dark:border-[#26262E] hover:border-[#C8C8D0] dark:hover:border-[#3A3A44]'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                          active
                            ? 'bg-[#0E4D3A] dark:bg-[#1E8E68] text-white'
                            : 'bg-white dark:bg-[#22222A] text-[#515154] dark:text-[#D1D1D6]'
                        }`}
                      >
                        <Icon className="w-4 h-4" strokeWidth={1.8} />
                      </div>
                      <p className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {option.title}
                      </p>
                      <p className="text-[12px] text-[#6E6E73] dark:text-[#A1A1A6] mt-1 leading-[1.45]">
                        {option.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* ===== STEP 4: CANTIDAD DE PREGUNTAS + LAUNCH CARD ===== */}
            <section
              aria-labelledby="gym-step-4"
              className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch"
            >
              {/* Quantity Picker Card */}
              <div className="md:col-span-6 rounded-[28px] bg-white dark:bg-[#141416] border border-[#EAEAEF] dark:border-[#242429] p-6 flex flex-col justify-between">
                <div>
                  <h2
                    id="gym-step-4"
                    className="text-[17px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7]"
                  >
                    <span className="text-[#D5A65E] mr-2 tabular-nums">04.</span>
                    Cantidad de preguntas
                  </h2>
                  <p className="text-[12px] text-[#6E6E73] dark:text-[#A1A1A6] mt-1 tabular-nums">
                    {questionPool.length}{' '}
                    {questionPool.length === 1
                      ? 'pregunta disponible'
                      : 'preguntas disponibles'}{' '}
                    en tu selección
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-4 gap-2">
                  {([5, 10, 15, 'all'] as QuestionCountOption[]).map((opt) => {
                    const active = questionCount === opt;
                    const label =
                      opt === 'all'
                        ? questionPool.length > 0
                          ? `Todas`
                          : 'Todas'
                        : String(opt);
                    return (
                      <button
                        key={String(opt)}
                        type="button"
                        onClick={() => setQuestionCount(opt)}
                        aria-pressed={active}
                        className={`py-2.5 px-2 rounded-2xl text-[13px] font-semibold tabular-nums transition-all cursor-pointer border ${
                          active
                            ? 'bg-[#1D1D1F] dark:bg-[#F5F5F7] border-[#1D1D1F] dark:border-[#F5F5F7] text-white dark:text-[#1D1D1F]'
                            : 'bg-[#F7F8FA] dark:bg-[#1A1A20] border-transparent text-[#515154] dark:text-[#D1D1D6] hover:border-[#D2D2D7] dark:hover:border-[#3A3A44]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dark Contrast Launch Card (inspired by ProHealth dark bottom-right card) */}
              <div className="md:col-span-6 rounded-[28px] bg-[#141716] dark:bg-[#191E1C] border border-[#242B28] text-white p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[12px] text-white/65">
                    <span>Tu sesión lista</span>
                    <ClipboardList
                      className="w-4 h-4 text-[#D5A65E]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[20px] font-semibold tracking-[-0.02em] mt-2 leading-snug">
                    {subject.name} ·{' '}
                    <span className="text-[#D5A65E] tabular-nums">
                      {effectiveQuestionCount}{' '}
                      {effectiveQuestionCount === 1 ? 'pregunta' : 'preguntas'}
                    </span>
                  </p>
                  <p className="text-[12px] text-white/65 mt-1 tabular-nums">
                    {selectedTopicIds.length}{' '}
                    {selectedTopicIds.length === 1
                      ? 'tema seleccionado'
                      : 'temas seleccionados'}{' '}
                    ·{' '}
                    {mode === 'mc'
                      ? 'Multiple Choice'
                      : mode === 'written'
                        ? 'Respuesta escrita'
                        : 'Mixto'}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    disabled={!canStart}
                    onClick={handleStartTraining}
                    className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[14px] font-semibold transition-all whitespace-nowrap ${
                      canStart
                        ? 'bg-[#0E4D3A] dark:bg-[#1E8E68] hover:bg-[#14654C] dark:hover:bg-[#23A377] text-white cursor-pointer shadow-[0_12px_28px_-12px_rgba(14,77,58,0.8)]'
                        : 'bg-white/10 text-white/40 cursor-not-allowed'
                    }`}
                  >
                    Comenzar entrenamiento
                    <ArrowUpRight className="w-4 h-4 text-[#D5A65E]" />
                  </button>
                  {!canStart && (
                    <p className="text-[11px] text-white/55 text-center mt-2">
                      {selectedTopicIds.length === 0
                        ? 'Elegí al menos un tema arriba para comenzar.'
                        : 'Los temas elegidos aún no tienen preguntas cargadas.'}
                    </p>
                  )}
                </div>
              </div>
            </section>
          </div>
        </div>
        )}

        {/* Minimalist Bottom Apostillas Bar on Builder */}
        <div className="mt-12 rounded-[24px] border border-[#EAEAEF] dark:border-[#242429] bg-white dark:bg-[#141416] px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">
            <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              ¿Preferís estudiar con las apostillas impresas?
            </span>{' '}
            Material físico de Fisiología, Bioquímica e Inmunología disponible en
            la facultad.
          </p>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0E4D3A] dark:text-[#34D399] hover:underline whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
