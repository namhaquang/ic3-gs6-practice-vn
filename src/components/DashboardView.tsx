import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Images,
  RotateCcw,
  Timer,
  XCircle,
} from 'lucide-react';
import { ExamHistoryItem, LevelCatalog, TabKey } from '../types/ic3';
import { LevelComingSoonPanel } from './LevelComingSoonPanel';

interface DashboardViewProps {
  catalog: LevelCatalog;
  completedUnits: number[];
  examHistory: ExamHistoryItem[];
  onSwitchTab: (tab: TabKey) => void;
  onOpenObjectiveStudy: (objId: number) => void;
  onQuickQuizObjective: (objId: number) => void;
  onQuickQuizPdfVisual: () => void;
  onRequestReset: () => void;
  onGoToLevel1: () => void;
  onOpenRoadmap: () => void;
}

export function DashboardView({
  catalog,
  completedUnits,
  examHistory,
  onSwitchTab,
  onOpenObjectiveStudy,
  onQuickQuizObjective,
  onQuickQuizPdfVisual,
  onRequestReset,
  onGoToLevel1,
  onOpenRoadmap,
}: DashboardViewProps) {
  if (catalog.status !== 'ready') {
    return (
      <LevelComingSoonPanel
        catalog={catalog}
        sectionLabel="Tổng quan cấp độ"
        sectionDescription={`Kho bài học và ngân hàng câu hỏi cho ${catalog.code} hiện đang ở trạng thái chờ nạp dữ liệu. Khung 7 Objectives chuẩn Certiport và hệ thống lưu tiến độ riêng của ${catalog.code} đã sẵn sàng kích hoạt ngay khi có dữ liệu.`}
        onGoToLevel1={onGoToLevel1}
        onOpenRoadmap={onOpenRoadmap}
      />
    );
  }

  const bestScore =
    examHistory.length > 0
      ? Math.max(...examHistory.map((h) => h.scaledScore))
      : null;

  const totalCompletionPct =
    catalog.units.length > 0
      ? Math.round((completedUnits.length / catalog.units.length) * 100)
      : 0;

  const pdfCount = catalog.questions.filter((q) => q.source === 'pdf').length;
  const sourceBreakdown = catalog.sources
    .map((src) => {
      const count = catalog.questions.filter((q) => q.source === src.id).length;
      return count > 0 ? `${count} ${src.shortLabel}` : null;
    })
    .filter(Boolean)
    .join(' · ');

  return (
    <div className="space-y-8">
      {/* Primary Hero Section */}
      <section className="rounded-2xl bg-certiport-900 px-6 py-8 sm:px-10 sm:py-10 text-white">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-wide text-blue-200">
            Chuẩn khảo thí Quốc tế Certiport · IC3 GS6 {catalog.code} ({catalog.shortLabel})
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight [text-wrap:balance]">
            Chinh phục chứng chỉ Tin học Quốc tế IC3 GS6 {catalog.code}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-blue-100">
            {catalog.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onSwitchTab('exam')}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Timer className="h-4 w-4" />
              <span>
                Thi thử chuẩn Certiport ({catalog.examQuestionCount} câu)
              </span>
            </button>
            {pdfCount > 0 && (
              <button
                type="button"
                onClick={onQuickQuizPdfVisual}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Images className="h-4 w-4" />
                <span>Luyện câu hỏi hình ảnh ({pdfCount})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onSwitchTab('study')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              <span>Học lý thuyết</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Full-Width KPI Strip */}
      <section
        aria-label="Tổng quan tiến độ học tập"
        className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
      >
        <div className="p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Tiến độ bài học ({catalog.code})
          </div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {completedUnits.length} / {catalog.units.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Đã hoàn thành {totalCompletionPct}% giáo trình
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Điểm thi cao nhất
          </div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-certiport-700 dark:text-blue-400 tabular-nums">
            {bestScore !== null ? `${bestScore} / 1000` : '-- / 1000'}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Ngưỡng đạt chuẩn: {catalog.passScore} điểm
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Ngân hàng câu hỏi
          </div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {catalog.questions.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {sourceBreakdown}
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Lượt thi thử đã nộp
          </div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {examHistory.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Lưu tách biệt cho {catalog.code}
          </div>
        </div>
      </section>

      {/* 7 Objectives Progress Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Tiến độ {catalog.objectives.length} Objectives — {catalog.code}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Chọn từng mục tiêu để xem trọng tâm lý thuyết hoặc luyện Quiz chuyên sâu theo đúng tỷ trọng đề thi.
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Đặt lại tiến độ {catalog.code}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {catalog.objectives.map((obj) => {
            const objUnits = catalog.units.filter((u) => u.obj === obj.id);
            const doneCount = objUnits.filter((u) =>
              completedUnits.includes(u.id)
            ).length;
            const pct =
              objUnits.length > 0
                ? Math.round((doneCount / objUnits.length) * 100)
                : 0;
            const qCount = catalog.questions.filter(
              (q) => q.obj === obj.id
            ).length;

            return (
              <article
                key={obj.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 transition-colors hover:border-blue-500/70"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="font-bold text-certiport-700 dark:text-blue-400">
                      {obj.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{obj.weight}% đề thi</span>
                    <span aria-hidden="true">·</span>
                    <span>{qCount} câu hỏi</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {obj.vi}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {obj.en}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium tabular-nums">
                      <span className="text-slate-600 dark:text-slate-300">
                        Đã học {doneCount}/{objUnits.length} bài
                      </span>
                      <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-certiport-700 dark:bg-blue-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenObjectiveStudy(obj.id)}
                      className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                    >
                      Ôn lý thuyết
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickQuizObjective(obj.id)}
                      className="flex-1 rounded-lg bg-certiport-800 px-3 py-2 text-xs font-semibold text-white hover:bg-certiport-700 whitespace-nowrap cursor-pointer"
                    >
                      Làm Quiz
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Recent Exam History */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Lịch sử bài thi thử {catalog.code} gần đây
          </h2>
          {examHistory.length > 0 && (
            <button
              type="button"
              onClick={() => onSwitchTab('exam')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-certiport-700 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>Làm đề thi mới</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {examHistory.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 py-10 px-4 text-center space-y-3">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Bạn chưa hoàn thành bài thi thử {catalog.code} nào. Hãy thử sức với bài thi mô phỏng {catalog.examQuestionCount} câu chuẩn Certiport để kiểm tra năng lực hiện tại.
            </p>
            <button
              type="button"
              onClick={() => onSwitchTab('exam')}
              className="inline-flex items-center gap-2 rounded-lg bg-certiport-800 px-4 py-2 text-xs font-semibold text-white hover:bg-certiport-700 cursor-pointer"
            >
              <span>Vào phòng thi thử</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-3 pr-4">Thời gian nộp bài</th>
                  <th className="py-3 px-4">Cấu hình đề thi</th>
                  <th className="py-3 px-4 text-right">Số câu đúng</th>
                  <th className="py-3 px-4 text-right">Điểm quy đổi</th>
                  <th className="py-3 pl-4 text-right">Kết quả</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {[...examHistory].reverse().map((item) => {
                  const passed = item.scaledScore >= catalog.passScore;
                  return (
                    <tr key={item.id}>
                      <td className="py-3 pr-4 font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums whitespace-nowrap">
                        {item.date}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                        {item.label}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap">
                        {item.correctCount} / {item.totalCount}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-certiport-700 dark:text-blue-400 tabular-nums whitespace-nowrap">
                        {item.scaledScore} / 1000
                      </td>
                      <td className="py-3 pl-4 text-right whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                            passed
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {passed ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <XCircle className="h-4 w-4" />
                          )}
                          <span>{passed ? 'PASS (Đạt)' : 'FAIL (Chưa đạt)'}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
