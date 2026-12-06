import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eraser,
  Flag,
  LayoutGrid,
  Lightbulb,
  RotateCcw,
  SlidersHorizontal,
  X,
  XCircle,
} from 'lucide-react';
import {
  evaluateAnswer,
  isQuestionAnswered,
  shuffleArray,
} from '../data/questionBank';
import {
  ExamHistoryItem,
  LevelCatalog,
  Objective,
  Question,
  QuestionSourceFilter,
  UserAnswer,
} from '../types/ic3';
import { ConfirmModal } from './ConfirmModal';
import { LevelComingSoonPanel } from './LevelComingSoonPanel';
import { QuestionCard } from './QuestionCard';

interface ExamSimulatorViewProps {
  catalog: LevelCatalog;
  onRecordExamResult: (entry: ExamHistoryItem) => void;
  onOpenObjectiveStudy: (objId: number) => void;
  onGoToLevel1: () => void;
  onOpenRoadmap: () => void;
}

type ExamMode = 'testing' | 'training';
type ReviewFilter = 'all' | 'wrong' | 'correct' | 'flagged';

function getDefaultWeights(objectives: Objective[]): Record<number, number> {
  const map: Record<number, number> = {};
  for (const o of objectives) map[o.id] = o.weight;
  return map;
}

export function ExamSimulatorView({
  catalog,
  onRecordExamResult,
  onOpenObjectiveStudy,
  onGoToLevel1,
  onOpenRoadmap,
}: ExamSimulatorViewProps) {
  // Setup Builder State
  const [source, setSource] = useState<QuestionSourceFilter>('all');
  const [questionCount, setQuestionCount] = useState<number>(
    catalog.examQuestionCount
  );
  const [durationMinutes, setDurationMinutes] = useState<number>(
    catalog.examDurationMinutes
  );
  const [examMode, setExamMode] = useState<ExamMode>('testing');
  const [weights, setWeights] = useState<Record<number, number>>(() =>
    getDefaultWeights(catalog.objectives)
  );

  // Active Exam State
  const [phase, setPhase] = useState<'setup' | 'active' | 'result'>('setup');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, UserAnswer>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [checkedTraining, setCheckedTraining] = useState<Record<string, boolean>>(
    {}
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(
    catalog.examDurationMinutes * 60
  );
  const [examLabel, setExamLabel] = useState<string>('');
  const [activeMode, setActiveMode] = useState<ExamMode>('testing');

  // Modals & Review Filters
  const [showGridModal, setShowGridModal] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  const totalWeight = useMemo(
    () => catalog.objectives.reduce((acc, o) => acc + (weights[o.id] || 0), 0),
    [catalog.objectives, weights]
  );

  const finishExam = useCallback(() => {
    setShowFinishModal(false);
    setShowGridModal(false);
    setPhase('result');
    setReviewFilter('all');

    const total = examQuestions.length;
    if (total === 0) return;

    const correctCount = examQuestions.filter((q) =>
      evaluateAnswer(q, userAnswers[q.id])
    ).length;
    const scaledScore = Math.round((correctCount / total) * 1000);

    onRecordExamResult({
      id: `exam_${Date.now()}`,
      date: new Date().toLocaleString('vi-VN'),
      label: examLabel,
      correctCount,
      totalCount: total,
      scaledScore,
      levelId: catalog.id,
    });
  }, [examQuestions, userAnswers, examLabel, onRecordExamResult, catalog.id]);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'active' || secondsLeft < 0) return;
    if (secondsLeft === 0) {
      finishExam();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, secondsLeft, finishExam]);

  if (catalog.status !== 'ready' || catalog.questions.length === 0) {
    return (
      <LevelComingSoonPanel
        catalog={catalog}
        sectionLabel="Phòng thi thử chuẩn Certiport"
        sectionDescription={`Phòng thi mô phỏng GMetrix Style (thang 1000 điểm, đếm ngược ${catalog.examDurationMinutes} phút, phân tích 7 Objectives) cho ${catalog.code} đã dựng sẵn kiến trúc và đang chờ nạp bộ đề ${catalog.code}.`}
        onGoToLevel1={onGoToLevel1}
        onOpenRoadmap={onOpenRoadmap}
      />
    );
  }

  const resetDefaults = () => {
    setSource('all');
    setQuestionCount(catalog.examQuestionCount);
    setDurationMinutes(catalog.examDurationMinutes);
    setExamMode('testing');
    setWeights(getDefaultWeights(catalog.objectives));
  };

  const normalizeWeights = () => {
    if (totalWeight <= 0) {
      setWeights(getDefaultWeights(catalog.objectives));
      return;
    }
    const next: Record<number, number> = {};
    let assigned = 0;
    catalog.objectives.forEach((o, idx) => {
      if (idx === catalog.objectives.length - 1) {
        next[o.id] = Math.max(0, 100 - assigned);
      } else {
        const val = Math.round(((weights[o.id] || 0) / totalWeight) * 100);
        next[o.id] = val;
        assigned += val;
      }
    });
    setWeights(next);
  };

  const startExam = (preset: 'standard_iig' | 'standard_mixed' | 'custom') => {
    let targetSource = source;
    let targetCount = Math.min(
      150,
      Math.max(5, Number(questionCount) || catalog.examQuestionCount)
    );
    let targetMinutes = Math.max(0, Number(durationMinutes) || 0);
    let targetMode: ExamMode = examMode;
    let label = `${catalog.code} — Đề tùy chỉnh (${targetCount} câu)`;
    let targetWeights = { ...weights };

    if (preset === 'standard_iig') {
      targetSource = 'iig';
      targetCount = catalog.examQuestionCount;
      targetMinutes = catalog.examDurationMinutes;
      targetMode = 'testing';
      label = `${catalog.code} — Đề Chuẩn Certiport #1 (${catalog.examQuestionCount} câu IIG)`;
      targetWeights = getDefaultWeights(catalog.objectives);
    } else if (preset === 'standard_mixed') {
      targetSource = 'all';
      targetCount = catalog.examQuestionCount;
      targetMinutes = catalog.examDurationMinutes;
      targetMode = 'testing';
      label = `${catalog.code} — Đề Chuẩn Mở Rộng #2 (${catalog.examQuestionCount} câu tổng hợp)`;
      targetWeights = getDefaultWeights(catalog.objectives);
    }

    let pool = catalog.questions;
    if (targetSource !== 'all') {
      pool = catalog.questions.filter((q) => q.source === targetSource);
    }
    if (pool.length === 0) pool = catalog.questions;

    const sumW =
      catalog.objectives.reduce(
        (acc, o) => acc + (targetWeights[o.id] || 0),
        0
      ) || 100;

    let chosen: Question[] = [];
    const usedIds = new Set<string>();

    for (const o of catalog.objectives) {
      const want = Math.round(
        (targetCount * (targetWeights[o.id] || 0)) / sumW
      );
      const candidates = shuffleArray(pool.filter((q) => q.obj === o.id));
      for (const q of candidates.slice(0, want)) {
        if (!usedIds.has(q.id) && chosen.length < targetCount) {
          chosen.push(q);
          usedIds.add(q.id);
        }
      }
    }

    if (chosen.length < targetCount) {
      const leftovers = shuffleArray(pool.filter((q) => !usedIds.has(q.id)));
      chosen = chosen.concat(leftovers.slice(0, targetCount - chosen.length));
    }

    const finalQuestions = shuffleArray(chosen).slice(0, targetCount);
    const initialAnswers: Record<string, UserAnswer> = {};
    for (const q of finalQuestions) {
      if (q.type === 'ordering') {
        initialAnswers[q.id] = q.items.map((_, i) => i);
      }
    }

    setExamQuestions(finalQuestions);
    setCurrentIndex(0);
    setUserAnswers(initialAnswers);
    setFlags({});
    setCheckedTraining({});
    setSecondsLeft(targetMinutes > 0 ? targetMinutes * 60 : -1);
    setExamLabel(label);
    setActiveMode(targetMode);
    setPhase('active');
  };

  const formatTimer = (sec: number) => {
    if (sec < 0) return 'Không giới hạn';
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  // ==================== SETUP PHASE ====================
  if (phase === 'setup') {
    const iigCount = catalog.questions.filter((q) => q.source === 'iig').length;

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
            <div>
              <p className="text-xs font-semibold text-certiport-700 dark:text-blue-400">
                Mô phỏng phòng thi Certiport · GMetrix Style · {catalog.code}
              </p>
              <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                Thi Thử Chuẩn Đề IC3 GS6 {catalog.code}
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Chấm điểm theo thang 1000 điểm quốc tế (Ngưỡng đạt PASS ≥ {catalog.passScore} điểm) kèm phân tích năng lực chi tiết theo {catalog.objectives.length} Objectives.
              </p>
            </div>
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Khôi phục tham số chuẩn</span>
            </button>
          </div>

          {/* Quick Exam Presets */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Chọn nhanh bộ đề chuẩn hoặc thi với cấu hình tùy chỉnh
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {iigCount > 0 && (
                <button
                  type="button"
                  onClick={() => startExam('standard_iig')}
                  className="rounded-xl border-2 border-certiport-700 bg-blue-50/60 dark:bg-blue-950/35 p-5 text-left transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/55 cursor-pointer"
                >
                  <div className="text-base font-bold text-certiport-800 dark:text-blue-300">
                    Đề Chuẩn Certiport #1
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {catalog.examQuestionCount} câu chuẩn IIG · {catalog.examDurationMinutes} phút · Testing Mode · Đúng tỷ trọng {catalog.objectives.length} Objectives
                  </p>
                </button>
              )}

              <button
                type="button"
                onClick={() => startExam('standard_mixed')}
                className="rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-left transition-colors hover:border-certiport-700 cursor-pointer"
              >
                <div className="text-base font-bold text-slate-900 dark:text-white">
                  Đề Chuẩn Mở Rộng #2
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {catalog.examQuestionCount} câu tổng hợp từ kho {catalog.questions.length} câu ({catalog.code}) · {catalog.examDurationMinutes} phút
                </p>
              </button>

              <button
                type="button"
                onClick={() => startExam('custom')}
                className="rounded-xl border-2 border-emerald-600/70 bg-emerald-50/50 dark:bg-emerald-950/25 p-5 text-left transition-colors hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-emerald-800 dark:text-emerald-300">
                    Thi theo Cấu hình dưới
                  </span>
                  <SlidersHorizontal className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Tùy chỉnh số câu, thời gian, chế độ Testing/Training và tỷ trọng %
                </p>
              </button>
            </div>
          </div>

          {/* Custom Exam Builder */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-5 space-y-5">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Tùy chỉnh Tham số Luyện thi (Custom Exam Builder)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="exam-source"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Nguồn câu hỏi
                </label>
                <select
                  id="exam-source"
                  value={source}
                  onChange={(e) =>
                    setSource(e.target.value as QuestionSourceFilter)
                  }
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                >
                  <option value="all">
                    Tất cả ({catalog.questions.length} câu — {catalog.code})
                  </option>
                  {catalog.sources.map((src) => {
                    const count = catalog.questions.filter(
                      (q) => q.source === src.id
                    ).length;
                    if (count === 0) return null;
                    return (
                      <option key={src.id} value={src.id}>
                        Chỉ {src.label} ({count} câu)
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="exam-count"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Số lượng câu hỏi (5 – 150)
                </label>
                <input
                  id="exam-count"
                  type="number"
                  min={5}
                  max={150}
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="exam-duration"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Thời gian làm bài (phút, 0 = không giới hạn)
                </label>
                <input
                  id="exam-duration"
                  type="number"
                  min={0}
                  max={180}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="exam-mode"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Chế độ GMetrix Style
                </label>
                <select
                  id="exam-mode"
                  value={examMode}
                  onChange={(e) => setExamMode(e.target.value as ExamMode)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                >
                  <option value="testing">Testing Mode (Nộp bài mới chấm)</option>
                  <option value="training">
                    Training Mode (Xem giải thích ngay)
                  </option>
                </select>
              </div>
            </div>

            {/* Objectives Weights */}
            <div className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                  Tỷ trọng % phân bổ theo {catalog.objectives.length} Objectives · Tổng hiện tại:{' '}
                  <strong
                    className={`font-mono ${
                      totalWeight === 100
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {totalWeight}%
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={normalizeWeights}
                  className="text-xs font-semibold text-certiport-700 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Tự động cân bằng 100%
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {catalog.objectives.map((o) => {
                  const w = weights[o.id] ?? 0;
                  const est = Math.round(
                    (Math.max(5, questionCount || catalog.examQuestionCount) * w) /
                      (totalWeight || 100)
                  );
                  return (
                    <div
                      key={o.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                          {o.code}: {o.vi}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          Ước tính: {est} câu
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          aria-label={`Tỷ trọng ${o.code}`}
                          value={w}
                          onChange={(e) =>
                            setWeights((prev) => ({
                              ...prev,
                              [o.id]: Math.max(0, Number(e.target.value) || 0),
                            }))
                          }
                          className="w-16 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 py-1 text-right font-mono text-xs font-bold text-slate-900 dark:text-slate-100 tabular-nums"
                        />
                        <span className="font-mono text-xs font-semibold text-slate-500">
                          %
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE EXAM PHASE ====================
  if (phase === 'active') {
    const currentQ = examQuestions[currentIndex];
    const unansweredCount = examQuestions.filter(
      (q) => !isQuestionAnswered(q, userAnswers[q.id])
    ).length;
    const isFlagged = currentQ ? Boolean(flags[currentQ.id]) : false;
    const showTrainingFeedback =
      activeMode === 'training' &&
      currentQ !== undefined &&
      Boolean(checkedTraining[currentQ.id]);

    return (
      <div className="space-y-4">
        {/* Authentic Certiport Dark-Navy Exam Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-certiport-900 px-5 py-3.5 text-white">
          <div>
            <div className="text-sm sm:text-base font-bold">
              Certiport · IC3 GS6 {catalog.code} — Digital Literacy
            </div>
            <div className="text-xs text-blue-200">
              {activeMode === 'training'
                ? 'Training Mode (Xem giải thích ngay)'
                : 'Testing Mode (Thi chuẩn khảo thí)'}{' '}
              · Thang điểm 1000
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-certiport-800 px-3.5 py-1.5">
              <Clock className="h-4 w-4 text-amber-300" />
              <span className="font-mono text-base font-bold text-amber-300 tabular-nums">
                {formatTimer(secondsLeft)}
              </span>
            </div>
            <div className="text-right tabular-nums">
              <div className="text-xs text-blue-200">Tiến độ</div>
              <div className="font-mono text-sm font-bold">
                Câu {currentIndex + 1} / {examQuestions.length}
              </div>
            </div>
          </div>
        </div>

        {/* Exam Utility Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                currentQ &&
                setFlags((prev) => ({
                  ...prev,
                  [currentQ.id]: !prev[currentQ.id],
                }))
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isFlagged
                  ? 'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Flag className="h-3.5 w-3.5 text-amber-500" />
              <span>
                {isFlagged ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!currentQ) return;
                setUserAnswers((prev) => {
                  const next = { ...prev };
                  if (currentQ.type === 'ordering') {
                    next[currentQ.id] = currentQ.items.map((_, i) => i);
                  } else {
                    delete next[currentQ.id];
                  }
                  return next;
                });
                setCheckedTraining((prev) => {
                  const next = { ...prev };
                  delete next[currentQ.id];
                  return next;
                });
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
            >
              <Eraser className="h-3.5 w-3.5 text-slate-500" />
              <span>Đặt lại câu này</span>
            </button>

            <button
              type="button"
              onClick={() => setShowGridModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-certiport-700 dark:text-blue-400" />
              <span>Bản đồ câu hỏi</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowFinishModal(true)}
            className="rounded-lg bg-rose-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-rose-700 whitespace-nowrap cursor-pointer"
          >
            Nộp bài (Finish Exam)
          </button>
        </div>

        {/* Question Workspace */}
        {currentQ && (
          <div className="min-h-[380px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
            <QuestionCard
              question={currentQ}
              userAnswer={userAnswers[currentQ.id]}
              showFeedback={showTrainingFeedback}
              objectives={catalog.objectives}
              units={catalog.units}
              onChange={(val) =>
                setUserAnswers((prev) => ({ ...prev, [currentQ.id]: val }))
              }
            />
          </div>
        )}

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Câu trước (Previous)</span>
          </button>

          <div className="flex items-center gap-2.5">
            {activeMode === 'training' && currentQ && (
              <button
                type="button"
                onClick={() =>
                  setCheckedTraining((prev) => ({ ...prev, [currentQ.id]: true }))
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 whitespace-nowrap cursor-pointer"
              >
                <Lightbulb className="h-4 w-4" />
                <span>Kiểm tra &amp; Giải thích</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (currentIndex >= examQuestions.length - 1) {
                  setShowFinishModal(true);
                } else {
                  setCurrentIndex((i) => i + 1);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-certiport-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-certiport-700 whitespace-nowrap cursor-pointer"
            >
              <span>
                {currentIndex === examQuestions.length - 1
                  ? 'Xem lại & Nộp bài'
                  : 'Câu tiếp theo (Next)'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Summary Grid Modal */}
        {showGridModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Bản đồ câu hỏi bài thi"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          >
            <div className="w-full max-w-2xl space-y-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Bản đồ câu hỏi bài thi (Summary Grid)
                </h3>
                <button
                  type="button"
                  onClick={() => setShowGridModal(false)}
                  aria-label="Đóng bản đồ câu hỏi"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-3.5 w-3.5 rounded bg-certiport-800" />
                  Đã trả lời
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-3.5 w-3.5 rounded border border-slate-300 dark:border-slate-600" />
                  Chưa trả lời
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-3.5 w-3.5 rounded bg-amber-400" />
                  Đánh dấu xem lại
                </span>
              </div>

              <div className="grid max-h-72 grid-cols-5 sm:grid-cols-9 gap-2 overflow-y-auto p-1">
                {examQuestions.map((q, idx) => {
                  const answered = isQuestionAnswered(q, userAnswers[q.id]);
                  const flagged = Boolean(flags[q.id]);
                  let cls =
                    'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-500';
                  if (flagged) {
                    cls = 'bg-amber-400 text-slate-950 font-bold';
                  } else if (answered) {
                    cls = 'bg-certiport-800 text-white font-semibold';
                  }
                  if (idx === currentIndex) {
                    cls +=
                      ' ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-900';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(idx);
                        setShowGridModal(false);
                      }}
                      className={`h-10 rounded-lg font-mono text-xs tabular-nums cursor-pointer ${cls}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowGridModal(false)}
                  className="rounded-lg bg-slate-900 dark:bg-slate-700 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Finish Exam Confirm Modal */}
        <ConfirmModal
          open={showFinishModal}
          title={`Nộp bài thi Certiport IC3 GS6 ${catalog.code}?`}
          message={
            unansweredCount > 0
              ? `Bạn còn ${unansweredCount} câu chưa trả lời. Bạn có chắc chắn muốn kết thúc bài thi và chấm điểm ngay bây giờ?`
              : 'Bạn đã trả lời tất cả câu hỏi. Xác nhận nộp bài để xem phiếu điểm Certiport Score Report?'
          }
          confirmLabel="Nộp bài & Chấm điểm"
          cancelLabel="Tiếp tục làm bài"
          onConfirm={finishExam}
          onCancel={() => setShowFinishModal(false)}
        />
      </div>
    );
  }

  // ==================== SCORE REPORT PHASE ====================
  const total = examQuestions.length;
  const correctCount = examQuestions.filter((q) =>
    evaluateAnswer(q, userAnswers[q.id])
  ).length;
  const scaledScore = total > 0 ? Math.round((correctCount / total) * 1000) : 0;
  const passed = scaledScore >= catalog.passScore;

  const objStats = catalog.objectives.map((o) => {
    const items = examQuestions.filter((q) => q.obj === o.id);
    const correct = items.filter((q) =>
      evaluateAnswer(q, userAnswers[q.id])
    ).length;
    const pct =
      items.length > 0 ? Math.round((correct / items.length) * 100) : null;
    return { obj: o, total: items.length, correct, pct };
  });

  const filteredReview = examQuestions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => {
      if (reviewFilter === 'wrong') return !evaluateAnswer(q, userAnswers[q.id]);
      if (reviewFilter === 'correct') return evaluateAnswer(q, userAnswers[q.id]);
      if (reviewFilter === 'flagged') return Boolean(flags[q.id]);
      return true;
    });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
        {/* Official Report Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <p className="text-xs font-semibold text-certiport-700 dark:text-blue-400">
              Certiport Official Score Report · {catalog.code}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Kết Quả Bài Thi IC3 GS6 {catalog.code}
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 tabular-nums">
              {examLabel} · Trả lời đúng {correctCount}/{total} câu hỏi
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="text-left md:text-right tabular-nums">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Điểm quy đổi (Ngưỡng đạt: {catalog.passScore})
              </div>
              <div
                className={`font-mono text-3xl sm:text-4xl font-extrabold ${
                  passed
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {scaledScore}{' '}
                <span className="text-base font-semibold text-slate-400">
                  / 1000
                </span>
              </div>
            </div>

            <div
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold ${
                passed
                  ? 'border-emerald-500/60 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : 'border-rose-500/60 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
              }`}
            >
              {passed ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <XCircle className="h-5 w-5" />
              )}
              <span>{passed ? 'PASS (Đạt chuẩn)' : 'FAIL (Chưa đạt)'}</span>
            </div>
          </div>
        </div>

        {/* Section Analysis */}
        <div className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Phân tích kết quả theo {catalog.objectives.length} Objectives (Section Analysis)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {objStats.map(({ obj, total: t, correct, pct }) => (
              <div
                key={obj.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="text-slate-900 dark:text-slate-100">
                    {obj.code}: {obj.vi}
                  </span>
                  <span className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                    {t > 0 ? `${correct}/${t} (${pct}%)` : 'Không có câu hỏi'}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      pct !== null && pct >= 70
                        ? 'bg-emerald-600'
                        : 'bg-amber-500'
                    }`}
                    style={{ width: `${pct ?? 0}%` }}
                  />
                </div>
                {pct !== null && pct < 70 && (
                  <div className="flex items-center justify-between pt-0.5 text-xs">
                    <span className="font-medium text-amber-700 dark:text-amber-400">
                      Cần củng cố thêm
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenObjectiveStudy(obj.id)}
                      className="font-semibold text-certiport-700 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      Ôn lại {obj.code}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Filterable Question Review */}
        <div className="space-y-4 border-t border-slate-200 dark:border-slate-800 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Xem lại chi tiết toàn bộ bài làm &amp; giải thích
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
                {(
                  [
                    ['all', `Tất cả (${total})`],
                    ['wrong', `Câu sai (${total - correctCount})`],
                    ['correct', `Câu đúng (${correctCount})`],
                    [
                      'flagged',
                      `Đánh dấu (${Object.values(flags).filter(Boolean).length})`,
                    ],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setReviewFilter(key)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                      reviewFilter === key
                        ? 'bg-white dark:bg-slate-900 text-certiport-800 dark:text-blue-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-certiport-800 px-4 py-2 text-xs font-semibold text-white hover:bg-certiport-700 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Làm đề thi khác</span>
              </button>
            </div>
          </div>

          {filteredReview.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 py-8 text-center text-sm text-slate-500">
              Không có câu hỏi nào thuộc nhóm lọc này.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReview.map(({ q, idx }) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/40 p-5"
                >
                  <div className="mb-3 flex items-center justify-between font-mono text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>Câu hỏi số {idx + 1}</span>
                    {flags[q.id] && (
                      <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                        <Flag className="h-3 w-3" />
                        <span>Đã đánh dấu</span>
                      </span>
                    )}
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
          )}
        </div>
      </div>
    </div>
  );
}
