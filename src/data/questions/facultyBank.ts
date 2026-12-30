import type { EraLabel, MultipleChoiceQuestion, OralQuestion, SubjectId } from '../subjectsData';
import { BIOQUIMICA_FACULTY_QUESTIONS } from './bioquimicaQuestions';
import { FISIOLOGIA_FACULTY_QUESTIONS } from './fisiologiaQuestions';
import { INMUNOLOGIA_FACULTY_QUESTIONS } from './inmunologiaQuestions';

export interface FacultyMcQuestion {
  id: string;
  kind: 'mc';
  subjectId: SubjectId;
  era: EraLabel;
  topicId: string;
  source: string;
  needsGraphReview?: boolean;
  data: MultipleChoiceQuestion;
}

export interface FacultyWrittenQuestion {
  id: string;
  kind: 'written';
  subjectId: SubjectId;
  era: EraLabel;
  topicId: string;
  source: string;
  data: OralQuestion;
}

export type FacultyQuestion = FacultyMcQuestion | FacultyWrittenQuestion;

export type FacultyModeFilter = 'mc' | 'written' | 'mixed';

export function getFacultyQuestionsForSubject(subjectId: SubjectId): FacultyQuestion[] {
  if (subjectId === 'fisiologia') {
    return FISIOLOGIA_FACULTY_QUESTIONS;
  }
  if (subjectId === 'bioquimica') {
    return BIOQUIMICA_FACULTY_QUESTIONS;
  }
  if (subjectId === 'inmunologia') {
    return INMUNOLOGIA_FACULTY_QUESTIONS;
  }
  return [];
}

export function getFacultyQuestionsForTopic(
  subjectId: SubjectId,
  topicId: string,
  mode: FacultyModeFilter = 'mixed',
): FacultyQuestion[] {
  const all = getFacultyQuestionsForSubject(subjectId);
  return all.filter((q) => {
    if (q.topicId !== topicId) return false;
    if (mode === 'mc') return q.kind === 'mc';
    if (mode === 'written') return q.kind === 'written';
    return true;
  });
}

export function getFacultyQuestionCountForEra(
  subjectId: SubjectId,
  era: EraLabel,
  mode: FacultyModeFilter = 'mixed',
): number {
  const all = getFacultyQuestionsForSubject(subjectId);
  return all.filter((q) => {
    if (q.era !== era) return false;
    if (mode === 'mc') return q.kind === 'mc';
    if (mode === 'written') return q.kind === 'written';
    return true;
  }).length;
}

export function hasFacultyBank(subjectId: SubjectId): boolean {
  return getFacultyQuestionsForSubject(subjectId).length > 0;
}
