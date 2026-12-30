/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GymMode } from './components/GymQuizSession';
import { GymView } from './components/GymView';
import { HomeView } from './components/HomeView';
import { MultipleChoiceSimulator } from './components/MultipleChoiceSimulator';
import { Navbar, NavTab } from './components/Navbar';
import { OralExamSimulator } from './components/OralExamSimulator';
import {
  SubjectSyllabusView,
  TopicProgress,
} from './components/SubjectSyllabusView';
import { TopicDetailView } from './components/TopicDetailView';
import { AuthRankingProvider } from './context/AuthRankingContext';
import {
  EraLabel,
  findTopicById,
  SITE_CONFIG,
  SUBJECTS,
  SubjectId,
  SyllabusTopicRow,
} from './data/subjectsData';

type ActiveView =
  | { screen: 'home' }
  | { screen: 'gym'; initialSubject?: SubjectId; initialMode?: GymMode }
  | { screen: 'about' }
  | { screen: 'subject'; subjectId: SubjectId; initialEra?: 'ALL' | EraLabel }
  | { screen: 'topic'; subjectId: SubjectId; topicId: string }
  | { screen: 'mc'; subjectId: SubjectId; topicId: string }
  | { screen: 'oral'; subjectId: SubjectId; topicId: string };

const PROGRESS_STORAGE_KEY = 'medstudy_progress_v1';
const THEME_STORAGE_KEY = 'byhomeo_theme_v1';

function loadProgress(): Record<string, TopicProgress> {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, TopicProgress>;
  } catch {
    return {};
  }
}

function loadInitialDarkMode(): boolean {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

export default function App() {
  const [view, setView] = useState<ActiveView>({ screen: 'home' });
  const [darkMode, setDarkMode] = useState<boolean>(() => loadInitialDarkMode());
  const [progressMap, setProgressMap] = useState<Record<string, TopicProgress>>(
    () => loadProgress()
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors gracefully
    }
  }, [darkMode]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [view]);

  const updateProgress = (topicId: string, patch: Partial<TopicProgress>) => {
    setProgressMap((prev) => {
      const existing = prev[topicId] ?? {};
      const nextBestMc =
        patch.bestMcPercent !== undefined
          ? Math.max(existing.bestMcPercent ?? 0, patch.bestMcPercent)
          : existing.bestMcPercent;

      const updated: Record<string, TopicProgress> = {
        ...prev,
        [topicId]: {
          ...existing,
          ...patch,
          bestMcPercent: nextBestMc,
        },
      };

      try {
        window.localStorage.setItem(
          PROGRESS_STORAGE_KEY,
          JSON.stringify(updated)
        );
      } catch {
        // Ignore storage quota errors gracefully
      }
      return updated;
    });
  };

  const activeNavTab: NavTab =
    view.screen === 'home'
      ? 'home'
      : view.screen === 'gym'
        ? 'gym'
        : view.screen === 'about'
          ? 'about'
          : view.subjectId;

  const handleSelectNavTab = (tab: NavTab) => {
    if (tab === 'home') {
      setView({ screen: 'home' });
    } else if (tab === 'gym') {
      setView({ screen: 'gym' });
    } else if (tab === 'about') {
      setView({ screen: 'about' });
    } else {
      setView({ screen: 'subject', subjectId: tab, initialEra: 'ALL' });
    }
  };

  const handleOpenGym = (subjectId?: SubjectId, mode?: GymMode) => {
    setView({
      screen: 'gym',
      initialSubject: subjectId,
      initialMode: mode,
    });
  };

  const handleSelectSubjectEra = (
    subjectId: SubjectId,
    era: 'ALL' | EraLabel
  ) => {
    setView({ screen: 'subject', subjectId, initialEra: era });
  };

  const handleSelectTopic = (subjectId: SubjectId, topic: SyllabusTopicRow) => {
    setView({ screen: 'topic', subjectId, topicId: topic.id });
  };

  const handleStartSimulator = (
    subjectId: SubjectId,
    topicId: string,
    mode: 'mc' | 'oral'
  ) => {
    setView({ screen: mode, subjectId, topicId });
  };

  const handleScrollHomeSection = (sectionId: string) => {
    if (view.screen !== 'home') {
      setView({ screen: 'home' });
      window.setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderMainContent = () => {
    if (view.screen === 'home') {
      return (
        <HomeView
          onNavigateSubject={(subjectId) =>
            setView({ screen: 'subject', subjectId, initialEra: 'ALL' })
          }
          onOpenGym={() => handleOpenGym()}
        />
      );
    }

    if (view.screen === 'gym') {
      return (
        <GymView
          initialSubject={view.initialSubject}
          initialMode={view.initialMode}
        />
      );
    }

    if (view.screen === 'about') {
      return <AboutView />;
    }

    if (view.screen === 'subject') {
      const subject = SUBJECTS[view.subjectId];
      return (
        <SubjectSyllabusView
          key={subject.id}
          subject={subject}
          initialEra={view.initialEra ?? 'ALL'}
          progressMap={progressMap}
          onSelectTopic={(topic) => handleSelectTopic(subject.id, topic)}
        />
      );
    }

    const subject = SUBJECTS[view.subjectId];
    const topic = findTopicById(view.subjectId, view.topicId);

    if (!topic) {
      return (
        <SubjectSyllabusView
          key={subject.id}
          subject={subject}
          progressMap={progressMap}
          onSelectTopic={(t) => handleSelectTopic(subject.id, t)}
        />
      );
    }

    if (view.screen === 'topic') {
      return (
        <TopicDetailView
          subjectName={subject.name}
          topic={topic}
          progress={progressMap[topic.id]}
          onBack={() => setView({ screen: 'subject', subjectId: subject.id })}
          onStartMultipleChoice={() =>
            setView({ screen: 'mc', subjectId: subject.id, topicId: topic.id })
          }
          onStartOral={() =>
            setView({
              screen: 'oral',
              subjectId: subject.id,
              topicId: topic.id,
            })
          }
        />
      );
    }

    if (view.screen === 'mc') {
      return (
        <MultipleChoiceSimulator
          key={`mc-${topic.id}`}
          topic={topic}
          onBackToTopic={() =>
            setView({
              screen: 'topic',
              subjectId: subject.id,
              topicId: topic.id,
            })
          }
          onSwitchToOral={() =>
            setView({
              screen: 'oral',
              subjectId: subject.id,
              topicId: topic.id,
            })
          }
          onComplete={(percent) =>
            updateProgress(topic.id, { bestMcPercent: percent })
          }
        />
      );
    }

    return (
      <OralExamSimulator
        key={`oral-${topic.id}`}
        topic={topic}
        onBackToTopic={() =>
          setView({
            screen: 'topic',
            subjectId: subject.id,
            topicId: topic.id,
          })
        }
        onSwitchToMc={() =>
          setView({ screen: 'mc', subjectId: subject.id, topicId: topic.id })
        }
        onComplete={() => updateProgress(topic.id, { oralCompleted: true })}
      />
    );
  };

  return (
    <ErrorBoundary>
      <AuthRankingProvider>
        <div className="min-h-screen flex flex-col bg-white dark:bg-[#0A0A0C] text-[#1D1D1F] dark:text-[#F5F5F7] transition-colors duration-200">
      <Navbar
        activeTab={activeNavTab}
        isDarkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onSelectTab={handleSelectNavTab}
        onSelectSubjectEra={handleSelectSubjectEra}
        onSelectTopic={handleSelectTopic}
        onStartSimulator={handleStartSimulator}
        onOpenGym={handleOpenGym}
        onScrollHomeSection={handleScrollHomeSection}
      />

      <main className="flex-1">{renderMainContent()}</main>

      <footer className="border-t border-[#F0F0F0] dark:border-[#222226] bg-white dark:bg-[#0A0A0C] transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#86868B] dark:text-[#8E8E93]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} · Guías de estudio médico
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleSelectNavTab('inmunologia')}
              className="hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors cursor-pointer"
            >
              Inmunología
            </button>
            <button
              type="button"
              onClick={() => handleSelectNavTab('fisiologia')}
              className="hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors cursor-pointer"
            >
              Fisiología
            </button>
            <button
              type="button"
              onClick={() => handleSelectNavTab('bioquimica')}
              className="hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors cursor-pointer"
            >
              Bioquímica
            </button>
            <button
              type="button"
              onClick={() => handleSelectNavTab('gym')}
              className="hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors cursor-pointer"
            >
              Gym
            </button>
            <button
              type="button"
              onClick={() => handleSelectNavTab('about')}
              className="hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors cursor-pointer"
            >
              About
            </button>
          </div>
        </div>
      </footer>
        </div>
      </AuthRankingProvider>
    </ErrorBoundary>
  );
}
