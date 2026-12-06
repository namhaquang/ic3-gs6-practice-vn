export type LevelId = 1 | 2 | 3;
export type LevelStatus = 'ready' | 'coming_soon';
export type TabKey = 'roadmap' | 'dashboard' | 'study' | 'quiz' | 'exam';

export type QuestionSource = 'iig' | 'custom' | 'pdf';
export type QuestionSourceFilter = 'all' | 'iig' | 'custom' | 'pdf';
export type QuestionFormat =
  | 'single'
  | 'multiple'
  | 'matrix'
  | 'matching'
  | 'hotspot'
  | 'ordering';

export type UiTemplateId =
  | 'browser_ed'
  | 'word_ui'
  | 'ppt_ui'
  | 'ports_ui'
  | 'cables_ui'
  | 'login_ui'
  | 'win10_start_ui'
  | 'email_ui';

export interface Objective {
  id: number;
  code: string;
  en: string;
  vi: string;
  weight: number;
  desc: string;
}

export interface UnitFigure {
  url: string;
  caption: string;
  alt: string;
}

export interface Unit {
  id: number;
  obj: number;
  title: string;
  summary: string;
  keyPoints: string[];
  figures?: UnitFigure[];
}

interface BaseQuestion {
  id: string;
  source: QuestionSource;
  obj: number;
  unit: number;
  question: string;
  explanation: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface SingleQuestion extends BaseQuestion {
  type: 'single';
  options: string[];
  answer: number;
}

export interface MultipleQuestion extends BaseQuestion {
  type: 'multiple';
  selectCount: number;
  options: string[];
  answer: number[];
}

export interface MatrixRow {
  text: string;
  ans: boolean;
}

export interface MatrixQuestion extends BaseQuestion {
  type: 'matrix';
  rows: MatrixRow[];
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  left: string[];
  right: string[];
  answer: number[];
}

export interface HotspotQuestion extends BaseQuestion {
  type: 'hotspot';
  uiTemplate: UiTemplateId;
  correctZone: string;
}

export interface OrderingQuestion extends BaseQuestion {
  type: 'ordering';
  items: string[];
  answer: number[];
}

export type Question =
  | SingleQuestion
  | MultipleQuestion
  | MatrixQuestion
  | MatchingQuestion
  | HotspotQuestion
  | OrderingQuestion;

export type UserAnswer =
  | number
  | number[]
  | Record<number, boolean>
  | (number | undefined)[]
  | string
  | undefined;

export interface ExamHistoryItem {
  id: string;
  date: string;
  label: string;
  correctCount: number;
  totalCount: number;
  scaledScore: number;
  levelId?: LevelId;
}

export interface LevelProgress {
  completedUnits: number[];
  examHistory: ExamHistoryItem[];
}

export interface PersistedAppState {
  darkMode: boolean;
  activeLevel: LevelId;
  levels: Record<LevelId, LevelProgress>;
}

export interface LevelSourceInfo {
  id: QuestionSource;
  label: string;
  shortLabel: string;
  description: string;
}

export interface LevelCatalog {
  id: LevelId;
  code: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  targetAudience: string;
  status: LevelStatus;
  statusLabel: string;
  passScore: number;
  examQuestionCount: number;
  examDurationMinutes: number;
  objectives: Objective[];
  units: Unit[];
  questions: Question[];
  sources: LevelSourceInfo[];
  plannedFocus: string[];
}

export interface QuickQuizPreset {
  scopeType: 'random' | 'objective' | 'unit';
  subScopeValue?: number;
  source?: QuestionSourceFilter;
  count?: string;
  triggerId: number;
}
