import { CheckCircle2, Clock } from 'lucide-react';
import { LEVEL_LIST } from '../data/levels';
import { LevelId } from '../types/ic3';

interface LevelSwitcherBarProps {
  activeLevel: LevelId;
  onSelectLevel: (levelId: LevelId) => void;
}

export function LevelSwitcherBar({
  activeLevel,
  onSelectLevel,
}: LevelSwitcherBarProps) {
  const current = LEVEL_LIST.find((l) => l.id === activeLevel) ?? LEVEL_LIST[0];

  return (
    <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/60">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">
            Cấp độ ôn luyện:
          </span>
          <div
            role="tablist"
            aria-label="Chọn cấp độ IC3 GS6"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-1"
          >
            {LEVEL_LIST.map((lvl) => {
              const active = lvl.id === activeLevel;
              const isReady = lvl.status === 'ready';
              return (
                <button
                  key={lvl.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectLevel(lvl.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-certiport-800 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {isReady ? (
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active
                          ? 'text-emerald-300'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    />
                  ) : (
                    <Clock
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active ? 'text-amber-300' : 'text-slate-400'
                      }`}
                    />
                  )}
                  <span>{lvl.code}</span>
                  <span
                    className={`hidden sm:inline font-normal ${
                      active
                        ? 'text-blue-100'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    · {lvl.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
          <span
            className={
              current.status === 'ready'
                ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                : 'font-semibold text-amber-700 dark:text-amber-400'
            }
          >
            {current.statusLabel}
          </span>
          <span aria-hidden="true">·</span>
          {current.status === 'ready' ? (
            <span>
              {current.units.length} Units · {current.questions.length} câu hỏi
            </span>
          ) : (
            <span>{current.objectives.length} Objectives chuẩn Certiport</span>
          )}
        </div>
      </div>
    </div>
  );
}
