import { ArrowLeft, Clock, Compass, Layers } from 'lucide-react';
import { LevelCatalog } from '../types/ic3';

interface LevelComingSoonPanelProps {
  catalog: LevelCatalog;
  sectionLabel: string;
  sectionDescription: string;
  onGoToLevel1: () => void;
  onOpenRoadmap: () => void;
}

export function LevelComingSoonPanel({
  catalog,
  sectionLabel,
  sectionDescription,
  onGoToLevel1,
  onOpenRoadmap,
}: LevelComingSoonPanelProps) {
  return (
    <div className="space-y-6">
      {/* Main Blueprint Status Banner */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Clock className="h-4 w-4 shrink-0" />
              <span>{catalog.code}</span>
              <span aria-hidden="true">·</span>
              <span>{catalog.statusLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-500 dark:text-slate-400">
                {sectionLabel}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white [text-wrap:balance]">
              {catalog.title}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {sectionDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onGoToLevel1}
              className="inline-flex items-center gap-2 rounded-lg bg-certiport-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-certiport-700 whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Ôn luyện Level 1 ngay</span>
            </button>
            <button
              type="button"
              onClick={onOpenRoadmap}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              <Compass className="h-4 w-4" />
              <span>Xem Lộ trình 3 Level</span>
            </button>
          </div>
        </div>

        {/* Standard Exam Blueprint Specs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50">
          <div className="p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Cấu trúc chuẩn Certiport
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">
              {catalog.objectives.length} Objectives
            </div>
          </div>
          <div className="p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Đề thi dự kiến
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">
              {catalog.examQuestionCount} câu / {catalog.examDurationMinutes} phút
            </div>
          </div>
          <div className="p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Ngưỡng đạt chuẩn
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-certiport-700 dark:text-blue-400 tabular-nums">
              {catalog.passScore} / 1000
            </div>
          </div>
          <div className="p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Kho dữ liệu hiện tại
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-amber-700 dark:text-amber-400 tabular-nums">
              0 bài · Sẵn sàng nạp
            </div>
          </div>
        </div>

        {/* Planned Focus Highlights */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Layers className="h-4 w-4 text-certiport-700 dark:text-blue-400" />
            <span>Trọng tâm kiến thức của {catalog.code}</span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {catalog.plannedFocus.map((item, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Official 7 Objectives Blueprint Grid */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Khung 7 Objectives chuẩn Certiport — {catalog.code}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Cấu trúc các lĩnh vực đánh giá đã được thiết lập sẵn; khi bổ sung giáo trình và ngân hàng câu hỏi {catalog.code}, toàn bộ bài học, Quiz và Thi thử sẽ tự động kích hoạt theo đúng 7 mục tiêu dưới đây.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {catalog.objectives.map((obj) => (
            <article
              key={obj.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                  <span className="font-bold text-certiport-700 dark:text-blue-400">
                    {obj.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Tỷ trọng {obj.weight}%</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {obj.vi}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {obj.en}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {obj.desc}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
