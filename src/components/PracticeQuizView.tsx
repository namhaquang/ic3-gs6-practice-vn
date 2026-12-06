import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  evaluateAnswer,
  FORMAT_LABELS,
  shuffleArray,
} from '../data/questionBank';
import {
  LevelCatalog,
  Question,
  QuestionFormat,
  QuestionSourceFilter,
  QuickQuizPreset,
  UserAnswer,
} from '../types/ic3';
import { ConfirmModal } from './ConfirmModal';
import { LevelComingSoonPanel } from './LevelComingSoonPanel';
import { QuestionCard } from './QuestionCard';

interface PracticeQuizViewProps {
  catalog: LevelCatalog;
  quickPreset: QuickQuizPreset | null;
  onConsumePreset: () => void;
  onGoToLevel1: () => void;
  onOpenRoadmap: () => void;
}

type ScopeType = 'random' | 'objective' | 'unit' | 'ui_only';

export function PracticeQuizView({
  catalog,
  quickPreset,
  onConsumePreset,
  onGoToLevel1,
  onOpenRoadmap,
}: PracticeQuizViewProps) {
  const [source, setSource] = useState<QuestionSourceFilter>('all');
  const [scopeType, setScopeType] = useState<ScopeType>('random');
  const [subScopeValue, setSubScopeValue] = useState<string>('1');
  const [formatFilter, setFormatFilter] = useState<'all' | QuestionFormat>('all');
  const [countSelect, setCountSelect] = useState<string>('20');

  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, UserAnswer>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [viewState, setViewState] = useState<'setup' | 'playing' | 'summary'>(
    'setup'
  );

  const [alertInfo, setAlertInfo] = useState<{
    title: string;
    message: string;
  } | null>(null);

  const matchingPool = useMemo(() => {
    let pool = catalog.questions;
    if (source !== 'all') {
      pool = pool.filter((q) => q.source === source);
    }

    if (scopeType === 'objective') {
      pool = pool.filter((q) => String(q.obj) === subScopeValue);
    } else if (scopeType === 'unit') {
      pool = pool.filter((q) => String(q.unit) === subScopeValue);
    } else if (scopeType === 'ui_only') {
      pool = pool.filter((q) => q.type === 'hotspot');
    }

    if (formatFilter !== 'all') {
      pool = pool.filter((q) => q.type === formatFilter);
    }
    return pool;
  }, [catalog.questions, source, scopeType, subScopeValue, formatFilter]);

  const launchQuiz = (pool: Question[], countStr: string) => {
    if (pool.length === 0) {
      setAlertInfo({
        title: 'Không có câu hỏi phù hợp',
        message:
          'Không tìm thấy câu hỏi nào khớp với bộ lọc bạn đã chọn. Hãy thử đổi nguồn câu hỏi hoặc chọn "Tất cả định dạng".',
      });
      return;
    }

    const shuffled = shuffleArray(pool);
    const selected =
      countStr === 'all' ? shuffled : shuffled.slice(0, Number(countStr));

    const initialAnswers: Record<string, UserAnswer> = {};
    for (const q of selected) {
      if (q.type === 'ordering') {
        initialAnswers[q.id] = q.items.map((_, i) => i);
      }
    }

    setSessionQuestions(selected);
    setCurrentIndex(0);
    setUserAnswers(initialAnswers);
    setCheckedMap({});
    setViewState('playing');
  };

  useEffect(() => {
    if (!quickPreset) return;
    if (catalog.status !== 'ready' || catalog.questions.length === 0) {
      onConsumePreset();
      return;
    }

    const nextSource = quickPreset.source ?? 'all';
    const nextCount = quickPreset.count ?? '20';
    setSource(nextSource);
    setScopeType(quickPreset.scopeType);
    if (quickPreset.subScopeValue !== undefined) {
      setSubScopeValue(String(quickPreset.subScopeValue));
    }
    setFormatFilter('all');
    setCountSelect(nextCount);

    let pool = catalog.questions;
    if (nextSource !== 'all') {
      pool = pool.filter((q) => q.source === nextSource);
    }

    if (
      quickPreset.scopeType === 'objective' &&
      quickPreset.subScopeValue !== undefined
    ) {
      pool = pool.filter((q) => q.obj === quickPreset.subScopeValue);
    } else if (
      quickPreset.scopeType === 'unit' &&
      quickPreset.subScopeValue !== undefined
    ) {
      pool = pool.filter((q) => q.unit === quickPreset.subScopeValue);
    }

    launchQuiz(pool, nextCount);
    onConsumePreset();
  }, [quickPreset, catalog.status, catalog.questions, onConsumePreset]);

  if (catalog.status !== 'ready' || catalog.questions.length === 0) {
    return (
      <LevelComingSoonPanel
        catalog={catalog}
        sectionLabel="Luyện tập Quiz theo chuyên đề"
        sectionDescription={`Ngân hàng câu hỏi luyện tập cho ${catalog.code} hiện chưa có dữ liệu. Bộ lọc nguồn, 6 định dạng câu hỏi Certiport và trình xem hình ảnh đã được kiến trúc sẵn sàng để hoạt động ngay khi bổ sung kho câu hỏi ${catalog.code}.`}
        onGoToLevel1={onGoToLevel1}
        onOpenRoadmap={onOpenRoadmap}
      />
    );
  }

  const sourceCards = [
    {
      id: 'all' as const,
      title: 'Tổng hợp Tất cả',
      count: `${catalog.questions.length} câu`,
      desc: catalog.sources
        .map((s) => {
          const c = catalog.questions.filter((q) => q.source === s.id).length;
          return c > 0 ? `${c} ${s.shortLabel}` : null;
        })
        .filter(Boolean)
        .join(' + '),
    },
    ...catalog.sources
      .map((src) => ({
        id: src.id,
        title: src.label,
        count: `${catalog.questions.filter((q) => q.source === src.id).length} câu`,
        desc: src.description,
        rawCount: catalog.questions.filter((q) => q.source === src.id).length,
      }))
      .filter((s) => s.rawCount > 0),
  ];

  const currentQ = sessionQuestions[currentIndex];
  const checkedCorrectCount = sessionQuestions.filter(
    (q) => checkedMap[q.id] && evaluateAnswer(q, userAnswers[q.id])
  ).length;

  const finalCorrectCount = sessionQuestions.filter((q) =>
    evaluateAnswer(q, userAnswers[q.id])
  ).length;

  if (viewState === 'setup') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Luyện Tập Quiz Theo Chuyên Đề — {catalog.code}
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Kiểm tra đáp án ngay lập tức sau mỗi câu hỏi kèm giải thích chi tiết và thực hành tương tác UI.
            </p>
          </div>

          {/* Step 1: Source Selector */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              1. Chọn nguồn ngân hàng câu hỏi
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {sourceCards.map((item) => {
                const active = source === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSource(item.id)}
                    className={`rounded-xl border-2 p-4 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-certiport-700 bg-blue-50/70 dark:bg-blue-950/35'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </span>
                      <span className="font-mono text-xs font-bold text-certiport-700 dark:text-blue-400 tabular-nums">
                        {item.count}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2-4: Scope, Format, Count */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="quiz-scope"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                2. Phạm vi ôn luyện
              </label>
              <select
                id="quiz-scope"
                value={scopeType}
                onChange={(e) => {
                  const val = e.target.value as ScopeType;
                  setScopeType(val);
                  setSubScopeValue('1');
                }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100"
              >
                <option value="random">Ngẫu nhiên tất cả</option>
                <option value="objective">
                  Theo từng {catalog.objectives.length} Objectives
                </option>
                <option value="unit">
                  Theo từng Unit (Bài 1 - {catalog.units.length})
                </option>
                <option value="ui_only">Chuyên đề Thực hành UI (Hotspot)</option>
              </select>
            </div>

            {(scopeType === 'objective' || scopeType === 'unit') && (
              <div className="space-y-1.5">
                <label
                  htmlFor="quiz-subscope"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  {scopeType === 'objective'
                    ? `Chọn Objective (1 - ${catalog.objectives.length})`
                    : `Chọn Unit (Bài 1 - ${catalog.units.length})`}
                </label>
                <select
                  id="quiz-subscope"
                  value={subScopeValue}
                  onChange={(e) => setSubScopeValue(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100"
                >
                  {scopeType === 'objective'
                    ? catalog.objectives.map((o) => (
                        <option key={o.id} value={String(o.id)}>
                          {o.code}: {o.vi}
                        </option>
                      ))
                    : catalog.units.map((u) => (
                        <option key={u.id} value={String(u.id)}>
                          {u.title}
                        </option>
                      ))}
                </select>
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="quiz-format"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                3. Định dạng câu hỏi
              </label>
              <select
                id="quiz-format"
                value={formatFilter}
                onChange={(e) =>
                  setFormatFilter(e.target.value as 'all' | QuestionFormat)
                }
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100"
              >
                <option value="all">Tất cả định dạng Certiport</option>
                {(Object.keys(FORMAT_LABELS) as QuestionFormat[]).map((key) => (
                  <option key={key} value={key}>
                    {FORMAT_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="quiz-count"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                4. Số lượng câu hỏi
              </label>
              <select
                id="quiz-count"
                value={countSelect}
                onChange={(e) => setCountSelect(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100"
              >
                <option value="10">10 câu hỏi</option>
                <option value="20">20 câu hỏi</option>
                <option value="30">30 câu hỏi</option>
                <option value="45">45 câu hỏi</option>
                <option value="all">Tất cả câu phù hợp</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
            <div className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              Tìm thấy{' '}
              <strong className="font-mono font-bold text-slate-900 dark:text-white">
                {matchingPool.length}
              </strong>{' '}
              câu hỏi phù hợp với bộ lọc hiện tại.
            </div>
            <button
              type="button"
              onClick={() => launchQuiz(matchingPool, countSelect)}
              className="inline-flex items-center gap-2 rounded-lg bg-certiport-800 px-6 py-2.5 text-sm font-bold text-white hover:bg-certiport-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="h-4 w-4" />
              <span>Bắt đầu Luyện Quiz</span>
            </button>
          </div>
        </div>

        <ConfirmModal
          open={Boolean(alertInfo)}
          title={alertInfo?.title ?? ''}
          message={alertInfo?.message ?? ''}
          showCancel={false}
          confirmLabel="Đã hiểu"
          onConfirm={() => setAlertInfo(null)}
          onCancel={() => setAlertInfo(null)}
        />
      </div>
    );
  }

  if (viewState === 'summary') {
    const accuracy =
      sessionQuestions.length > 0
        ? Math.round((finalCorrectCount / sessionQuestions.length) * 100)
        : 0;

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
            <div>
              <p className="text-xs font-semibold text-certiport-700 dark:text-blue-400">
                Tổng kết phiên luyện tập · {catalog.code}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                Hoàn thành {sessionQuestions.length} câu hỏi Quiz
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right tabular-nums">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Kết quả chính xác
                </div>
                <div className="font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                  {finalCorrectCount} / {sessionQuestions.length} ({accuracy}%)
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewState('setup')}
                className="inline-flex items-center gap-2 rounded-lg bg-certiport-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-certiport-700 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Luyện bộ đề khác</span>
              </button>
            </div>
          </div>

          <div className="space-y-5">
            {sessionQuestions.map((q, idx) => (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 p-5"
              >
                <div className="mb-3 font-mono text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                  Câu hỏi {idx + 1} / {sessionQuestions.length}
                </div>
                <QuestionCard
                  question={q}
                  userAnswer={userAnswers[q.id]}
                  showFeedback={true}
                  readOnly={true}
                  objectives={catalog.objectives}
                  units={catalog.units}
                  onChange={() => {}}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Playing state
  const progressPct = Math.round(
    ((currentIndex + 1) / Math.max(1, sessionQuestions.length)) * 100
  );

  return (
    <div className="space-y-5">
      {/* Top Progress Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <button
            type="button"
            onClick={() => setViewState('setup')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Thoát</span>
          </button>
          <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
            Câu {currentIndex + 1} / {sessionQuestions.length}
          </span>
          <span
            aria-hidden="true"
            className="text-slate-300 dark:text-slate-700"
          >
            ·
          </span>
          <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
            Đã kiểm tra đúng: {checkedCorrectCount}
          </span>
        </div>

        <div className="h-2 w-full sm:w-56 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-certiport-700 dark:bg-blue-500 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Active Question Workspace */}
      {currentQ && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
          <QuestionCard
            question={currentQ}
            userAnswer={userAnswers[currentQ.id]}
            showFeedback={Boolean(checkedMap[currentQ.id])}
            objectives={catalog.objectives}
            units={catalog.units}
            onChange={(val) =>
              setUserAnswers((prev) => ({ ...prev, [currentQ.id]: val }))
            }
          />
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Câu trước</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {currentQ && (
            <button
              type="button"
              onClick={() =>
                setCheckedMap((prev) => ({ ...prev, [currentQ.id]: true }))
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 whitespace-nowrap cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Kiểm tra đáp án</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (currentIndex >= sessionQuestions.length - 1) {
                setViewState('summary');
              } else {
                setCurrentIndex((i) => i + 1);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-certiport-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-certiport-700 whitespace-nowrap cursor-pointer"
          >
            <span>
              {currentIndex === sessionQuestions.length - 1
                ? 'Hoàn thành & Tổng kết'
                : 'Câu tiếp theo'}
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
