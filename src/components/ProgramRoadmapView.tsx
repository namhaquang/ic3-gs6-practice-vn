import { ArrowRight, Award, CheckCircle2, Clock } from 'lucide-react';
import { LEVEL_CATALOGS, LEVEL_LIST } from '../data/levels';
import { LevelId, LevelProgress, TabKey } from '../types/ic3';

interface ProgramRoadmapViewProps {
  activeLevel: LevelId;
  levelsProgress: Record<LevelId, LevelProgress>;
  onEnterLevel: (levelId: LevelId, targetTab: TabKey) => void;
}

export function ProgramRoadmapView({
  activeLevel,
  levelsProgress,
  onEnterLevel,
}: ProgramRoadmapViewProps) {
  const passedLevelsCount = LEVEL_LIST.filter((lvl) => {
    const history = levelsProgress[lvl.id]?.examHistory ?? [];
    return history.some((h) => h.scaledScore >= lvl.passScore);
  }).length;

  const readyLevelsCount = LEVEL_LIST.filter((l) => l.status === 'ready').length;
  const totalQuestionsAvailable = LEVEL_LIST.reduce(
    (sum, lvl) => sum + lvl.questions.length,
    0
  );

  const l1Objectives = LEVEL_CATALOGS[1].objectives;

  return (
    <div className="space-y-8">
      {/* Master Certification Hero */}
      <section className="rounded-2xl bg-certiport-900 px-6 py-8 sm:px-10 sm:py-10 text-white">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3.5">
            <p className="text-xs font-semibold tracking-wide text-blue-200">
              Hệ thống Chứng chỉ Quốc tế Certiport · IC3 Digital Literacy Global Standard 6
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight [text-wrap:balance]">
              Lộ trình 3 Cấp độ chinh phục IC3 GS6 Master
            </h1>
            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-blue-100">
              Chứng chỉ IC3 GS6 gồm 3 cấp độ liên thông (Level 1, Level 2, Level 3) đánh giá xuyên suốt 7 lĩnh vực năng lực số. Vượt qua ngưỡng 700/1000 điểm ở cả 3 bài thi sẽ giúp bạn đạt chứng chỉ IC3 GS6 Master.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onEnterLevel(1, 'dashboard')}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Vào ôn luyện Level 1</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onEnterLevel(1, 'exam')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Thi thử Level 1 (45 câu)</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/10 p-5 sm:min-w-[260px] space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-100">
              <Award className="h-4 w-4 text-amber-300" />
              <span>Tiến trình IC3 GS6 Master</span>
            </div>
            <div className="font-mono text-3xl font-extrabold tabular-nums">
              {passedLevelsCount} / {LEVEL_LIST.length}{' '}
              <span className="text-sm font-medium text-blue-200">
                Level đạt chuẩn
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-300"
                style={{
                  width: `${Math.round((passedLevelsCount / LEVEL_LIST.length) * 100)}%`,
                }}
              />
            </div>
            <p className="text-xs text-blue-200 tabular-nums">
              Hiện mở {readyLevelsCount}/3 Level · {totalQuestionsAvailable} câu hỏi sẵn sàng
            </p>
          </div>
        </div>
      </section>

      {/* 3-Level Cards Grid */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Chọn cấp độ để ôn tập hoặc xem khung chương trình
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Tiến độ bài học và lịch sử điểm thi được lưu tách biệt cho từng cấp độ, sẵn sàng mở rộng dữ liệu Level 2 và Level 3.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {LEVEL_LIST.map((lvl) => {
            const progress = levelsProgress[lvl.id] ?? {
              completedUnits: [],
              examHistory: [],
            };
            const isReady = lvl.status === 'ready';
            const isCurrent = lvl.id === activeLevel;
            const bestScore =
              progress.examHistory.length > 0
                ? Math.max(...progress.examHistory.map((h) => h.scaledScore))
                : null;
            const passed = bestScore !== null && bestScore >= lvl.passScore;
            const unitPct =
              lvl.units.length > 0
                ? Math.round(
                    (progress.completedUnits.length / lvl.units.length) * 100
                  )
                : 0;

            return (
              <article
                key={lvl.id}
                className={`flex flex-col justify-between gap-5 rounded-2xl border p-6 transition-colors bg-white dark:bg-slate-900 ${
                  isCurrent
                    ? 'border-certiport-700 dark:border-blue-500'
                    : 'border-slate-200 dark:border-slate-800 hover:border-blue-400'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="font-mono font-bold text-certiport-700 dark:text-blue-400">
                      {lvl.code} · {lvl.shortLabel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        isReady
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {isReady ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                      <span>{lvl.statusLabel}</span>
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {lvl.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {lvl.targetAudience}
                    </p>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 text-xs tabular-nums">
                    <div>
                      <div className="text-slate-500 dark:text-slate-400">
                        Kho học liệu
                      </div>
                      <div className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white">
                        {isReady
                          ? `${lvl.units.length} bài · ${lvl.questions.length} câu`
                          : 'Chờ nạp dữ liệu'}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500 dark:text-slate-400">
                        Điểm cao nhất
                      </div>
                      <div
                        className={`mt-0.5 font-mono font-bold ${
                          passed
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {bestScore !== null
                          ? `${bestScore}/${lvl.passScore}+`
                          : '-- / 1000'}
                      </div>
                    </div>
                  </div>

                  {isReady && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-medium tabular-nums">
                        <span className="text-slate-600 dark:text-slate-300">
                          Tiến độ lý thuyết: {progress.completedUnits.length}/
                          {lvl.units.length} bài
                        </span>
                        <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {unitPct}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-certiport-700 dark:bg-blue-500"
                          style={{ width: `${unitPct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <ul className="space-y-1.5 list-disc pl-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lvl.plannedFocus.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {isReady ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onEnterLevel(lvl.id, 'dashboard')}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-certiport-800 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-certiport-700 whitespace-nowrap cursor-pointer"
                      >
                        <span>Mở {lvl.code}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEnterLevel(lvl.id, 'quiz')}
                        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer"
                      >
                        Luyện Quiz
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onEnterLevel(lvl.id, 'dashboard')}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer"
                    >
                      <span>Xem khung 7 Objectives {lvl.code}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 7 Domains Progression Table across Level 1 -> Level 2 -> Level 3 */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Ma trận tỷ trọng 7 Objectives xuyên suốt 3 Cấp độ
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Cả 3 bài thi IC3 GS6 đều đánh giá trên cùng 7 lĩnh vực năng lực số nhưng tăng dần độ sâu thực hành và tỷ trọng sáng tạo nội dung/cộng tác.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <tr>
                <th className="py-3 pr-4">Lĩnh vực (Objective)</th>
                <th className="py-3 px-4 text-right whitespace-nowrap">
                  Level 1 (Nền tảng)
                </th>
                <th className="py-3 px-4 text-right whitespace-nowrap">
                  Level 2 (Trung cấp)
                </th>
                <th className="py-3 pl-4 text-right whitespace-nowrap">
                  Level 3 (Nâng cao)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {l1Objectives.map((obj) => {
                const w2 =
                  LEVEL_CATALOGS[2].objectives.find((o) => o.id === obj.id)
                    ?.weight ?? 0;
                const w3 =
                  LEVEL_CATALOGS[3].objectives.find((o) => o.id === obj.id)
                    ?.weight ?? 0;

                return (
                  <tr key={obj.id}>
                    <td className="py-3 pr-4">
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        {obj.code}: {obj.vi}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {obj.en}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-semibold text-certiport-700 dark:text-blue-400 tabular-nums">
                      {obj.weight}%
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                      {w2}%
                    </td>
                    <td className="py-3 pl-4 text-right font-mono font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                      {w3}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
