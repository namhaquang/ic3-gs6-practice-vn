import { useCallback, useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ConfirmModal } from './components/ConfirmModal';
import { DashboardView } from './components/DashboardView';
import { ExamSimulatorView } from './components/ExamSimulatorView';
import { LevelSwitcherBar } from './components/LevelSwitcherBar';
import { PracticeQuizView } from './components/PracticeQuizView';
import { ProgramRoadmapView } from './components/ProgramRoadmapView';
import { StudyHubView } from './components/StudyHubView';
import {
  createEmptyLevelsProgress,
  getLevelCatalog,
  LEVEL_LIST,
} from './data/levels';
import {
  ExamHistoryItem,
  LevelId,
  LevelProgress,
  PersistedAppState,
  QuickQuizPreset,
  TabKey,
} from './types/ic3';

const STORAGE_KEY = 'ic3_gs6_multi_level_state_v1';
const LEGACY_STORAGE_KEY = 'ic3_gs6_lv1_state_v4';

const DEFAULT_PERSISTED: PersistedAppState = {
  darkMode: false,
  activeLevel: 1,
  levels: createEmptyLevelsProgress(),
};

function sanitizeLevelProgress(raw?: Partial<LevelProgress>): LevelProgress {
  return {
    completedUnits: Array.isArray(raw?.completedUnits) ? raw.completedUnits : [],
    examHistory: Array.isArray(raw?.examHistory) ? raw.examHistory : [],
  };
}

function loadInitialState(): PersistedAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
      const activeLevel: LevelId =
        parsed.activeLevel === 1 ||
        parsed.activeLevel === 2 ||
        parsed.activeLevel === 3
          ? parsed.activeLevel
          : 1;
      const levels = createEmptyLevelsProgress();
      if (parsed.levels) {
        levels[1] = sanitizeLevelProgress(parsed.levels[1]);
        levels[2] = sanitizeLevelProgress(parsed.levels[2]);
        levels[3] = sanitizeLevelProgress(parsed.levels[3]);
      }
      return {
        darkMode: Boolean(parsed.darkMode),
        activeLevel,
        levels,
      };
    }

    // Seamless migration from single-level v4 storage into Level 1 bucket
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as {
        darkMode?: boolean;
        completedUnits?: number[];
        examHistory?: ExamHistoryItem[];
      };
      const levels = createEmptyLevelsProgress();
      levels[1] = sanitizeLevelProgress({
        completedUnits: legacy.completedUnits,
        examHistory: legacy.examHistory,
      });
      return {
        darkMode: Boolean(legacy.darkMode),
        activeLevel: 1,
        levels,
      };
    }

    return DEFAULT_PERSISTED;
  } catch {
    return DEFAULT_PERSISTED;
  }
}

const NAV_ITEMS: { key: TabKey; label: string }[] = [
  { key: 'roadmap', label: 'Lộ trình' },
  { key: 'dashboard', label: 'Tổng quan' },
  { key: 'study', label: 'Lý thuyết' },
  { key: 'quiz', label: 'Luyện Quiz' },
  { key: 'exam', label: 'Thi thử' },
];

export default function App() {
  const [persisted, setPersisted] = useState<PersistedAppState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');

  const [studyTarget, setStudyTarget] = useState<{
    mode: 'objective' | 'unit';
    id: number;
    key: number;
  }>({ mode: 'objective', id: 1, key: 0 });

  const [quickQuizPreset, setQuickQuizPreset] = useState<QuickQuizPreset | null>(
    null
  );
  const [showResetModal, setShowResetModal] = useState(false);

  const activeLevel = persisted.activeLevel;
  const activeCatalog = getLevelCatalog(activeLevel);
  const activeProgress =
    persisted.levels[activeLevel] ?? { completedUnits: [], examHistory: [] };

  // Sync dark mode class on <html> and persist to localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', persisted.darkMode);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  const handleToggleDarkMode = () => {
    setPersisted((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const handleSelectLevel = useCallback((levelId: LevelId) => {
    setPersisted((prev) => ({ ...prev, activeLevel: levelId }));
    setQuickQuizPreset(null);
    setStudyTarget((prev) => ({ mode: 'objective', id: 1, key: prev.key + 1 }));
  }, []);

  const handleEnterLevel = useCallback(
    (levelId: LevelId, targetTab: TabKey) => {
      setPersisted((prev) => ({ ...prev, activeLevel: levelId }));
      setQuickQuizPreset(null);
      setStudyTarget((prev) => ({ mode: 'objective', id: 1, key: prev.key + 1 }));
      setActiveTab(targetTab);
    },
    []
  );

  const handleGoToLevel1 = useCallback(() => {
    setPersisted((prev) => ({ ...prev, activeLevel: 1 }));
    setQuickQuizPreset(null);
    setStudyTarget((prev) => ({ mode: 'objective', id: 1, key: prev.key + 1 }));
  }, []);

  const handleOpenRoadmap = useCallback(() => {
    setActiveTab('roadmap');
  }, []);

  const handleToggleUnitComplete = useCallback(
    (unitId: number) => {
      setPersisted((prev) => {
        const level = prev.activeLevel;
        const curr = prev.levels[level] ?? {
          completedUnits: [],
          examHistory: [],
        };
        const exists = curr.completedUnits.includes(unitId);
        const completedUnits = exists
          ? curr.completedUnits.filter((id) => id !== unitId)
          : [...curr.completedUnits, unitId];
        return {
          ...prev,
          levels: {
            ...prev.levels,
            [level]: { ...curr, completedUnits },
          },
        };
      });
    },
    []
  );

  const handleRecordExamResult = useCallback((entry: ExamHistoryItem) => {
    setPersisted((prev) => {
      const level = entry.levelId ?? prev.activeLevel;
      const curr = prev.levels[level] ?? {
        completedUnits: [],
        examHistory: [],
      };
      return {
        ...prev,
        levels: {
          ...prev.levels,
          [level]: {
            ...curr,
            examHistory: [...curr.examHistory, { ...entry, levelId: level }],
          },
        },
      };
    });
  }, []);

  const handleOpenObjectiveStudy = useCallback((objId: number) => {
    setStudyTarget((prev) => ({
      mode: 'objective',
      id: objId,
      key: prev.key + 1,
    }));
    setActiveTab('study');
  }, []);

  const handleQuickQuizObjective = useCallback((objId: number) => {
    setQuickQuizPreset({
      scopeType: 'objective',
      subScopeValue: objId,
      source: 'all',
      triggerId: Date.now(),
    });
    setActiveTab('quiz');
  }, []);

  const handleQuickQuizUnit = useCallback((unitId: number) => {
    setQuickQuizPreset({
      scopeType: 'unit',
      subScopeValue: unitId,
      source: 'all',
      triggerId: Date.now(),
    });
    setActiveTab('quiz');
  }, []);

  const handleQuickQuizPdfVisual = useCallback(() => {
    setQuickQuizPreset({
      scopeType: 'random',
      source: 'pdf',
      count: 'all',
      triggerId: Date.now(),
    });
    setActiveTab('quiz');
  }, []);

  const handleConsumePreset = useCallback(() => {
    setQuickQuizPreset(null);
  }, []);

  const handleConfirmReset = () => {
    setPersisted((prev) => ({
      ...prev,
      levels: {
        ...prev.levels,
        [prev.activeLevel]: {
          completedUnits: [],
          examHistory: [],
        },
      },
    }));
    setShowResetModal(false);
  };

  const totalQuestionsAcrossLevels = LEVEL_LIST.reduce(
    (sum, lvl) => sum + lvl.questions.length,
    0
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('roadmap')}
            className="text-lg font-extrabold tracking-tight text-certiport-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            IC3 GS6
          </button>

          {/* Zone 2: Clean Single-line Text Navigation Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`relative py-5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-certiport-800 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-certiport-800 dark:bg-blue-400" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Right Control */}
          <button
            type="button"
            onClick={handleToggleDarkMode}
            aria-label={
              persisted.darkMode
                ? 'Chuyển sang giao diện Sáng'
                : 'Chuyển sang giao diện Tối'
            }
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {persisted.darkMode ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                <span>Chế độ Sáng</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-certiport-800" />
                <span>Chế độ Tối</span>
              </>
            )}
          </button>
        </div>

        {/* Compact Mobile Navigation Row */}
        <nav
          aria-label="Điều hướng di động"
          className="flex md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-1 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`flex-1 border-b-2 px-2 py-2.5 text-center text-xs font-semibold whitespace-nowrap ${
                  active
                    ? 'border-certiport-800 text-certiport-800 dark:border-blue-400 dark:text-blue-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Workspace Level Switcher Bar (shown on Level-scoped views) */}
      {activeTab !== 'roadmap' && (
        <LevelSwitcherBar
          activeLevel={activeLevel}
          onSelectLevel={handleSelectLevel}
        />
      )}

      {/* Main Workspace */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
        {activeTab === 'roadmap' && (
          <ProgramRoadmapView
            activeLevel={activeLevel}
            levelsProgress={persisted.levels}
            onEnterLevel={handleEnterLevel}
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            catalog={activeCatalog}
            completedUnits={activeProgress.completedUnits}
            examHistory={activeProgress.examHistory}
            onSwitchTab={setActiveTab}
            onOpenObjectiveStudy={handleOpenObjectiveStudy}
            onQuickQuizObjective={handleQuickQuizObjective}
            onQuickQuizPdfVisual={handleQuickQuizPdfVisual}
            onRequestReset={() => setShowResetModal(true)}
            onGoToLevel1={handleGoToLevel1}
            onOpenRoadmap={handleOpenRoadmap}
          />
        )}

        {activeTab === 'study' && (
          <StudyHubView
            key={`${activeCatalog.id}_${studyTarget.key}`}
            catalog={activeCatalog}
            completedUnits={activeProgress.completedUnits}
            initialMode={studyTarget.mode}
            initialSelectedId={studyTarget.id}
            onToggleUnitComplete={handleToggleUnitComplete}
            onQuickQuizObjective={handleQuickQuizObjective}
            onQuickQuizUnit={handleQuickQuizUnit}
            onGoToLevel1={handleGoToLevel1}
            onOpenRoadmap={handleOpenRoadmap}
          />
        )}

        {activeTab === 'quiz' && (
          <PracticeQuizView
            key={activeCatalog.id}
            catalog={activeCatalog}
            quickPreset={quickQuizPreset}
            onConsumePreset={handleConsumePreset}
            onGoToLevel1={handleGoToLevel1}
            onOpenRoadmap={handleOpenRoadmap}
          />
        )}

        {activeTab === 'exam' && (
          <ExamSimulatorView
            key={activeCatalog.id}
            catalog={activeCatalog}
            onRecordExamResult={handleRecordExamResult}
            onOpenObjectiveStudy={handleOpenObjectiveStudy}
            onGoToLevel1={handleGoToLevel1}
            onOpenRoadmap={handleOpenRoadmap}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 dark:text-slate-400 sm:px-6 lg:px-8 tabular-nums">
          <span>
            IC3 GS6 · Lộ trình 3 Cấp độ (Level 1 – 2 – 3) ·{' '}
            {totalQuestionsAcrossLevels} Câu hỏi sẵn sàng
          </span>
          <span>Ngưỡng đạt chuẩn Certiport: 700 / 1000 điểm mỗi Level</span>
        </div>
      </footer>

      <ConfirmModal
        open={showResetModal}
        title={`Đặt lại dữ liệu học tập của ${activeCatalog.code}?`}
        message={`Hành động này sẽ xóa tiến độ các bài học đã đánh dấu hoàn thành và lịch sử thi thử của riêng ${activeCatalog.code} trên trình duyệt này (dữ liệu của các Level khác được giữ nguyên). Bạn có chắc chắn muốn tiếp tục?`}
        confirmLabel={`Đặt lại ${activeCatalog.code}`}
        cancelLabel="Hủy"
        tone="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />
    </div>
  );
}
