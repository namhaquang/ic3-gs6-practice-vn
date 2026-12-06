import { useMemo, useState } from 'react';
import { Check, Play, Search, ZoomIn } from 'lucide-react';
import { LevelCatalog, UnitFigure } from '../types/ic3';
import { resolveAssetUrl } from '../utils/assetUrl';
import { ImageLightbox, LightboxImage } from './ImageLightbox';
import { LevelComingSoonPanel } from './LevelComingSoonPanel';

interface StudyHubViewProps {
  catalog: LevelCatalog;
  completedUnits: number[];
  initialMode: 'objective' | 'unit';
  initialSelectedId: number;
  onToggleUnitComplete: (unitId: number) => void;
  onQuickQuizObjective: (objId: number) => void;
  onQuickQuizUnit: (unitId: number) => void;
  onGoToLevel1: () => void;
  onOpenRoadmap: () => void;
}

function UnitFiguresStrip({
  figures,
  onOpenImage,
}: {
  figures?: UnitFigure[];
  onOpenImage: (img: LightboxImage) => void;
}) {
  if (!figures || figures.length === 0) return null;

  return (
    <div className="space-y-2.5 pt-2">
      <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
        Hình ảnh minh họa giáo trình ({figures.length} hình · bấm để phóng to)
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {figures.map((fig) => (
          <button
            key={fig.url}
            type="button"
            onClick={() => onOpenImage(fig)}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-left transition-colors hover:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-zoom-in"
          >
            <div className="relative flex h-40 w-full items-center justify-center bg-white p-2.5">
              <img
                src={resolveAssetUrl(fig.url)}
                alt={fig.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
              <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-slate-700 opacity-85 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-3 w-3 text-certiport-700" />
                <span>Xem lớn</span>
              </span>
            </div>
            <div className="border-t border-slate-100 dark:border-slate-800 px-3 py-2 text-xs leading-snug text-slate-600 dark:text-slate-300">
              {fig.caption}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function StudyHubView({
  catalog,
  completedUnits,
  initialMode,
  initialSelectedId,
  onToggleUnitComplete,
  onQuickQuizObjective,
  onQuickQuizUnit,
  onGoToLevel1,
  onOpenRoadmap,
}: StudyHubViewProps) {
  const [studyMode, setStudyMode] = useState<'objective' | 'unit'>(initialMode);
  const [selectedId, setSelectedId] = useState<number>(initialSelectedId);
  const [keyword, setKeyword] = useState('');
  const [objFilter, setObjFilter] = useState<string>('all');
  const [lightboxImg, setLightboxImg] = useState<LightboxImage | null>(null);

  const normalizedQuery = keyword.trim().toLowerCase();

  const filteredObjectives = useMemo(() => {
    return catalog.objectives.filter((o) => {
      if (objFilter !== 'all' && String(o.id) !== objFilter) return false;
      if (!normalizedQuery) return true;
      const relatedUnits = catalog.units.filter((u) => u.obj === o.id);
      return (
        o.vi.toLowerCase().includes(normalizedQuery) ||
        o.en.toLowerCase().includes(normalizedQuery) ||
        o.desc.toLowerCase().includes(normalizedQuery) ||
        relatedUnits.some(
          (u) =>
            u.title.toLowerCase().includes(normalizedQuery) ||
            u.summary.toLowerCase().includes(normalizedQuery) ||
            u.keyPoints.some((kp) => kp.toLowerCase().includes(normalizedQuery))
        )
      );
    });
  }, [catalog.objectives, catalog.units, objFilter, normalizedQuery]);

  const filteredUnits = useMemo(() => {
    return catalog.units.filter((u) => {
      if (objFilter !== 'all' && String(u.obj) !== objFilter) return false;
      if (!normalizedQuery) return true;
      return (
        u.title.toLowerCase().includes(normalizedQuery) ||
        u.summary.toLowerCase().includes(normalizedQuery) ||
        u.keyPoints.some((kp) => kp.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [catalog.units, objFilter, normalizedQuery]);

  if (catalog.status !== 'ready' || catalog.units.length === 0) {
    return (
      <LevelComingSoonPanel
        catalog={catalog}
        sectionLabel="Kho Lý thuyết & Giáo trình"
        sectionDescription={`Danh sách các bài học (Units) và hình ảnh giáo trình chi tiết của ${catalog.code} chưa được nạp vào kho dữ liệu. Bạn có thể tham khảo trước 7 Objectives của ${catalog.code} bên dưới hoặc quay lại ôn tập kho 35 bài học đầy đủ của Level 1.`}
        onGoToLevel1={onGoToLevel1}
        onOpenRoadmap={onOpenRoadmap}
      />
    );
  }

  const activeObj =
    filteredObjectives.find((o) => o.id === selectedId) || filteredObjectives[0];
  const activeUnit =
    filteredUnits.find((u) => u.id === selectedId) || filteredUnits[0];

  const handleModeSwitch = (nextMode: 'objective' | 'unit') => {
    setStudyMode(nextMode);
    setSelectedId(1);
  };

  return (
    <div className="space-y-6">
      {/* Header & Filter Controls */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Kho Kiến Thức IC3 GS6 {catalog.code}
            </h1>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Tra cứu nhanh trọng tâm {catalog.objectives.length} Objectives chuẩn khảo thí hoặc học tuần tự theo {catalog.units.length} Units giáo trình.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Chế độ xem lý thuyết"
            className="inline-flex self-start rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700"
          >
            <button
              type="button"
              role="tab"
              aria-selected={studyMode === 'objective'}
              onClick={() => handleModeSwitch('objective')}
              className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                studyMode === 'objective'
                  ? 'bg-white dark:bg-slate-900 text-certiport-800 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Theo {catalog.objectives.length} Objectives
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={studyMode === 'unit'}
              onClick={() => handleModeSwitch('unit')}
              className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                studyMode === 'unit'
                  ? 'bg-white dark:bg-slate-900 text-certiport-800 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Theo {catalog.units.length} Units
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Tìm từ khóa (VD: RAM, ROM, Phishing, Cookie, Ctrl+H, Creative Commons...)"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
            />
          </div>
          <select
            aria-label="Lọc theo Objective"
            value={objFilter}
            onChange={(e) => setObjFilter(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
          >
            <option value="all">
              Tất cả {catalog.objectives.length} Objectives
            </option>
            {catalog.objectives.map((o) => (
              <option key={o.id} value={String(o.id)}>
                {o.code}: {o.vi} ({o.en})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Two-Zone Reader Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation List */}
        <aside className="lg:col-span-4 space-y-2 max-h-[74vh] overflow-y-auto pr-1">
          {studyMode === 'objective' ? (
            filteredObjectives.length === 0 ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-sm text-slate-500">
                Không có Objective nào khớp từ khóa.
              </div>
            ) : (
              filteredObjectives.map((obj) => {
                const isSelected = activeObj?.id === obj.id;
                const objUnits = catalog.units.filter((u) => u.obj === obj.id);
                const doneCount = objUnits.filter((u) =>
                  completedUnits.includes(u.id)
                ).length;

                return (
                  <button
                    key={obj.id}
                    type="button"
                    onClick={() => setSelectedId(obj.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-certiport-700 bg-blue-50/70 dark:bg-blue-950/35'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                      <span className="font-bold text-certiport-700 dark:text-blue-400">
                        {obj.code} · {obj.weight}%
                      </span>
                      <span>
                        {doneCount}/{objUnits.length} bài
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      {obj.vi}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {obj.en}
                    </div>
                  </button>
                );
              })
            )
          ) : filteredUnits.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-sm text-slate-500">
              Không tìm thấy bài học phù hợp.
            </div>
          ) : (
            filteredUnits.map((unit) => {
              const isSelected = activeUnit?.id === unit.id;
              const isDone = completedUnits.includes(unit.id);
              const obj = catalog.objectives.find((o) => o.id === unit.obj);

              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => setSelectedId(unit.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-certiport-700 bg-blue-50/70 dark:bg-blue-950/35'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="font-semibold text-certiport-700 dark:text-blue-400">
                      {obj?.code}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                        <Check className="h-3.5 w-3.5" />
                        <span>Đã học</span>
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">
                    {unit.title}
                  </div>
                </button>
              );
            })
          )}
        </aside>

        {/* Right Detail Reader */}
        <article className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 min-h-[460px]">
          {studyMode === 'objective' ? (
            !activeObj ? (
              <p className="text-sm text-slate-500">
                Không tìm thấy nội dung phù hợp với từ khóa.
              </p>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-certiport-700 dark:text-blue-400 tabular-nums">
                      {activeObj.code} · Tỷ trọng chuẩn {activeObj.weight}% đề thi Certiport
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {activeObj.vi} ({activeObj.en})
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeObj.desc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onQuickQuizObjective(activeObj.id)}
                    className="inline-flex items-center gap-2 self-start rounded-lg bg-certiport-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-certiport-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Luyện Quiz {activeObj.code}</span>
                  </button>
                </div>

                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {catalog.units
                    .filter((u) => u.obj === activeObj.id)
                    .map((u) => {
                      const isDone = completedUnits.includes(u.id);
                      return (
                        <div
                          key={u.id}
                          className="py-5 first:pt-0 last:pb-0 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white">
                              {u.title}
                            </h3>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onToggleUnitComplete(u.id)}
                                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                                  isDone
                                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                    : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                              >
                                <Check className="h-3.5 w-3.5" />
                                <span>
                                  {isDone ? 'Đã học xong' : 'Đánh dấu đã học'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onQuickQuizUnit(u.id)}
                                className="rounded-lg border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 px-3 py-1.5 text-xs font-semibold text-certiport-800 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-950/70 whitespace-nowrap cursor-pointer"
                              >
                                Quiz Bài {u.id}
                              </button>
                            </div>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-300">
                            {u.summary}
                          </p>
                          <ul className="space-y-1.5 list-disc pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                            {u.keyPoints.map((kp, i) => (
                              <li key={i}>{kp}</li>
                            ))}
                          </ul>
                          <UnitFiguresStrip
                            figures={u.figures}
                            onOpenImage={setLightboxImg}
                          />
                        </div>
                      );
                    })}
                </div>
              </div>
            )
          ) : !activeUnit ? (
            <p className="text-sm text-slate-500">
              Không tìm thấy bài học phù hợp.
            </p>
          ) : (
            (() => {
              const obj = catalog.objectives.find(
                (o) => o.id === activeUnit.obj
              );
              const isDone = completedUnits.includes(activeUnit.id);
              return (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold text-certiport-700 dark:text-blue-400">
                        {obj?.code} · {obj?.vi} ({obj?.en})
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {activeUnit.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {activeUnit.summary}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleUnitComplete(activeUnit.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isDone
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>
                          {isDone ? 'Đã hoàn thành' : 'Đánh dấu đã học'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickQuizUnit(activeUnit.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-certiport-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-certiport-700 whitespace-nowrap cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>Làm Quiz Unit này</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Trọng tâm kiến thức &amp; ghi nhớ chuẩn thi Certiport
                    </h3>
                    <ol className="space-y-3">
                      {activeUnit.keyPoints.map((kp, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4"
                        >
                          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-certiport-800 font-mono text-xs font-bold text-white tabular-nums">
                            {idx + 1}
                          </span>
                          <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                            {kp}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <UnitFiguresStrip
                    figures={activeUnit.figures}
                    onOpenImage={setLightboxImg}
                  />
                </div>
              );
            })()
          )}
        </article>
      </div>

      <ImageLightbox image={lightboxImg} onClose={() => setLightboxImg(null)} />
    </div>
  );
}
