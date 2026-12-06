import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ImageOff,
  MousePointerClick,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import { OBJECTIVES, UNITS } from '../data/curriculum';
import { evaluateAnswer, FORMAT_LABELS } from '../data/questionBank';
import { Objective, Question, Unit, UserAnswer } from '../types/ic3';
import { resolveAssetUrl } from '../utils/assetUrl';
import { HotspotMockup } from './HotspotMockup';
import { ImageLightbox, LightboxImage } from './ImageLightbox';

interface QuestionCardProps {
  question: Question;
  userAnswer: UserAnswer;
  showFeedback: boolean;
  readOnly?: boolean;
  objectives?: Objective[];
  units?: Unit[];
  onChange: (answer: UserAnswer) => void;
}

export function QuestionCard({
  question: q,
  userAnswer,
  showFeedback,
  readOnly = false,
  objectives = OBJECTIVES,
  units = UNITS,
  onChange,
}: QuestionCardProps) {
  const [lightboxImg, setLightboxImg] = useState<LightboxImage | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [q.id, q.imageUrl]);

  const obj = objectives.find((o) => o.id === q.obj);
  const unit = units.find((u) => u.id === q.unit);
  const isCorrect = showFeedback ? evaluateAnswer(q, userAnswer) : false;

  const sourceLabel =
    q.source === 'iig'
      ? 'Chuẩn IIG'
      : q.source === 'pdf'
      ? 'Hình ảnh PDF'
      : 'Câu hỏi tự tạo';

  const sourceColorClass =
    q.source === 'iig'
      ? 'font-semibold text-emerald-700 dark:text-emerald-400'
      : q.source === 'pdf'
      ? 'font-semibold text-indigo-700 dark:text-indigo-400'
      : 'font-semibold text-blue-700 dark:text-blue-400';

  const handleMultiToggle = (idx: number) => {
    if (readOnly) return;
    const current = Array.isArray(userAnswer) ? [...(userAnswer as number[])] : [];
    const pos = current.indexOf(idx);
    if (pos >= 0) current.splice(pos, 1);
    else current.push(idx);
    onChange(current);
  };

  const handleMatrixSelect = (rowIdx: number, val: boolean) => {
    if (readOnly) return;
    const current =
      userAnswer && typeof userAnswer === 'object' && !Array.isArray(userAnswer)
        ? { ...(userAnswer as Record<number, boolean>) }
        : {};
    current[rowIdx] = val;
    onChange(current);
  };

  const handleMatchingSelect = (leftIdx: number, rightVal: string) => {
    if (readOnly) return;
    const current = Array.isArray(userAnswer)
      ? [...(userAnswer as (number | undefined)[])]
      : [];
    current[leftIdx] = rightVal === '' ? undefined : Number(rightVal);
    onChange(current);
  };

  const handleOrderMove = (pos: number, dir: -1 | 1) => {
    if (readOnly || q.type !== 'ordering') return;
    const base =
      Array.isArray(userAnswer) && userAnswer.length === q.items.length
        ? [...(userAnswer as number[])]
        : q.items.map((_, i) => i);
    const target = pos + dir;
    if (target < 0 || target >= base.length) return;
    [base[pos], base[target]] = [base[target], base[pos]];
    onChange(base);
  };

  return (
    <div className="space-y-5">
      {/* Clean Unboxed Typographic Metadata */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
        <span className={sourceColorClass}>{sourceLabel}</span>
        <span aria-hidden="true">·</span>
        <span className="font-semibold text-slate-700 dark:text-slate-300">
          {obj ? `${obj.code} (${obj.vi})` : ''}
        </span>
        <span aria-hidden="true">·</span>
        <span>{unit ? unit.title : ''}</span>
        <span aria-hidden="true">·</span>
        <span>{FORMAT_LABELS[q.type]}</span>
      </div>

      {/* Question Prompt */}
      <h3 className="text-base sm:text-lg font-bold leading-relaxed text-slate-900 dark:text-slate-100">
        {q.question}
      </h3>

      {/* Optional PDF Textbook Visual Figure with Click-to-Zoom Lightbox */}
      {q.imageUrl && (
        <figure className="space-y-2">
          {imgFailed ? (
            <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 px-4 py-8 text-center">
              <ImageOff className="h-6 w-6 text-slate-400" />
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {q.imageAlt || 'Hình ảnh minh họa giáo trình'}
              </span>
            </div>
          ) : (
            <div className="group relative flex flex-col items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white p-3 sm:p-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxImg({
                    url: q.imageUrl!,
                    alt: q.imageAlt || q.question,
                    caption: q.imageCaption,
                  })
                }
                aria-label={`Phóng to hình ảnh: ${q.imageCaption || q.imageAlt || 'Hình minh họa'}`}
                className="relative flex w-full justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg cursor-zoom-in"
              >
                <img
                  src={resolveAssetUrl(q.imageUrl)}
                  alt={q.imageAlt || q.question}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="max-h-72 sm:max-h-80 w-auto max-w-full rounded-md object-contain"
                />
                <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-xs transition-opacity group-hover:opacity-100 sm:opacity-85">
                  <ZoomIn className="h-3.5 w-3.5 text-certiport-700" />
                  <span>Phóng to</span>
                </span>
              </button>
            </div>
          )}
          {q.imageCaption && (
            <figcaption className="text-center text-xs text-slate-500 dark:text-slate-400">
              {q.imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      <ImageLightbox image={lightboxImg} onClose={() => setLightboxImg(null)} />

      {/* Format 1: Single Choice */}
      {q.type === 'single' && (
        <div className="space-y-2.5" role="radiogroup" aria-label="Chọn một đáp án">
          {q.options.map((opt, idx) => {
            const isSelected = userAnswer === idx;
            let stateStyle =
              'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500';
            if (showFeedback) {
              if (idx === q.answer) {
                stateStyle =
                  'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/35 text-emerald-950 dark:text-emerald-200 font-semibold';
              } else if (isSelected) {
                stateStyle =
                  'border-rose-500 bg-rose-50/80 dark:bg-rose-950/35 text-rose-950 dark:text-rose-200';
              }
            } else if (isSelected) {
              stateStyle =
                'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 font-semibold text-slate-950 dark:text-white';
            }

            return (
              <label
                key={idx}
                className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors duration-150 ${
                  readOnly ? 'cursor-default' : 'cursor-pointer'
                } ${stateStyle}`}
              >
                <input
                  type="radio"
                  name={`q_${q.id}`}
                  checked={isSelected}
                  disabled={readOnly}
                  onChange={() => !readOnly && onChange(idx)}
                  className="mt-1 h-4 w-4 accent-blue-600"
                />
                <span className="flex-1 text-sm leading-relaxed">
                  <span className="mr-1.5 font-mono font-semibold text-slate-500 dark:text-slate-400">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  {opt}
                </span>
                {showFeedback && idx === q.answer && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                )}
                {showFeedback && isSelected && idx !== q.answer && (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
              </label>
            );
          })}
        </div>
      )}

      {/* Format 2: Multiple Choice */}
      {q.type === 'multiple' && (
        <div className="space-y-3">
          <div className="text-xs font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
            Yêu cầu chọn chính xác {q.selectCount} đáp án (Đã chọn:{' '}
            {Array.isArray(userAnswer) ? userAnswer.length : 0}/{q.selectCount})
          </div>
          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const selectedArr = Array.isArray(userAnswer)
                ? (userAnswer as number[])
                : [];
              const isSelected = selectedArr.includes(idx);
              let stateStyle =
                'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500';

              if (showFeedback) {
                if (q.answer.includes(idx)) {
                  stateStyle =
                    'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/35 text-emerald-950 dark:text-emerald-200 font-semibold';
                } else if (isSelected) {
                  stateStyle =
                    'border-rose-500 bg-rose-50/80 dark:bg-rose-950/35 text-rose-950 dark:text-rose-200';
                }
              } else if (isSelected) {
                stateStyle =
                  'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 font-semibold text-slate-950 dark:text-white';
              }

              return (
                <label
                  key={idx}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors duration-150 ${
                    readOnly ? 'cursor-default' : 'cursor-pointer'
                  } ${stateStyle}`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    disabled={readOnly}
                    onChange={() => handleMultiToggle(idx)}
                    className="mt-1 h-4 w-4 rounded accent-blue-600"
                  />
                  <span className="flex-1 text-sm leading-relaxed">
                    <span className="mr-1.5 font-mono font-semibold text-slate-500 dark:text-slate-400">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </span>
                  {showFeedback && q.answer.includes(idx) && (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {showFeedback && isSelected && !q.answer.includes(idx) && (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Format 3: True / False Matrix */}
      {q.type === 'matrix' && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-800/70 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">Phát biểu / Nhận định</th>
                <th className="w-24 px-3 py-3 text-center whitespace-nowrap">
                  Đúng (Yes)
                </th>
                <th className="w-24 px-3 py-3 text-center whitespace-nowrap">
                  Sai (No)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {q.rows.map((row, rIdx) => {
                const record =
                  userAnswer &&
                  typeof userAnswer === 'object' &&
                  !Array.isArray(userAnswer)
                    ? (userAnswer as Record<number, boolean>)
                    : {};
                const val = record[rIdx];
                const rowCorrect = val === row.ans;
                let rowBg = 'bg-white dark:bg-slate-900';
                if (showFeedback) {
                  rowBg = rowCorrect
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30'
                    : 'bg-rose-50/70 dark:bg-rose-950/30';
                }

                return (
                  <tr key={rIdx} className={rowBg}>
                    <td className="px-4 py-3 leading-relaxed text-slate-800 dark:text-slate-200">
                      <div>{row.text}</div>
                      {showFeedback && !rowCorrect && (
                        <div className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          Đáp án đúng: {row.ans ? 'Đúng (Yes)' : 'Sai (No)'}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-3 text-center">
                      <input
                        type="radio"
                        name={`mat_${q.id}_${rIdx}`}
                        checked={val === true}
                        disabled={readOnly}
                        onChange={() => handleMatrixSelect(rIdx, true)}
                        aria-label={`Chọn Đúng cho phát biểu ${rIdx + 1}`}
                        className="h-4 w-4 cursor-pointer accent-blue-600"
                      />
                    </td>
                    <td className="px-3 py-3 text-center">
                      <input
                        type="radio"
                        name={`mat_${q.id}_${rIdx}`}
                        checked={val === false}
                        disabled={readOnly}
                        onChange={() => handleMatrixSelect(rIdx, false)}
                        aria-label={`Chọn Sai cho phát biểu ${rIdx + 1}`}
                        className="h-4 w-4 cursor-pointer accent-blue-600"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Format 4: Matching */}
      {q.type === 'matching' && (
        <div className="space-y-3">
          {q.left.map((leftText, lIdx) => {
            const ansArr = Array.isArray(userAnswer)
              ? (userAnswer as (number | undefined)[])
              : [];
            const chosenRight = ansArr[lIdx];
            const pairCorrect = chosenRight === q.answer[lIdx];

            let borderStyle = 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900';
            if (showFeedback) {
              borderStyle = pairCorrect
                ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30'
                : 'border-rose-500 bg-rose-50/60 dark:bg-rose-950/30';
            }

            return (
              <div
                key={lIdx}
                className={`flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-xl border p-3.5 ${borderStyle}`}
              >
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 md:w-5/12">
                  {leftText}
                </div>
                <div className="md:w-7/12">
                  <select
                    disabled={readOnly}
                    value={chosenRight === undefined ? '' : String(chosenRight)}
                    onChange={(e) => handleMatchingSelect(lIdx, e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  >
                    <option value="">-- Chọn định nghĩa / cặp tương ứng --</option>
                    {q.right.map((rText, rIdx) => (
                      <option key={rIdx} value={String(rIdx)}>
                        {rText}
                      </option>
                    ))}
                  </select>
                  {showFeedback && !pairCorrect && (
                    <div className="mt-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Đáp án đúng: {q.right[q.answer[lIdx]]}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Format 5: Interactive UI Hotspot */}
      {q.type === 'hotspot' && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
            <MousePointerClick className="h-4 w-4 shrink-0" />
            <span>
              Nhấp chuột trực tiếp vào vùng chức năng tương ứng trên giao diện mô phỏng:
            </span>
          </div>
          <HotspotMockup
            template={q.uiTemplate}
            selectedZone={typeof userAnswer === 'string' ? userAnswer : undefined}
            showFeedback={showFeedback}
            correctZone={q.correctZone}
            disabled={readOnly}
            onSelect={(zoneId) => onChange(zoneId)}
          />
        </div>
      )}

      {/* Format 6: Ordering */}
      {q.type === 'ordering' && (
        <div className="space-y-2.5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sử dụng nút mũi tên Lên / Xuống để sắp xếp các mục theo đúng trình tự yêu cầu:
          </p>
          <div className="space-y-2">
            {(Array.isArray(userAnswer) && userAnswer.length === q.items.length
              ? (userAnswer as number[])
              : q.items.map((_, i) => i)
            ).map((itemIdx, pos, arr) => {
              const stepCorrect = itemIdx === q.answer[pos];
              let rowStyle =
                'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40';
              if (showFeedback) {
                rowStyle = stepCorrect
                  ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                  : 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30';
              }

              return (
                <div
                  key={`${itemIdx}_${pos}`}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${rowStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-certiport-800 font-mono text-xs font-bold text-white tabular-nums">
                      #{pos + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {q.items[itemIdx]}
                    </span>
                  </div>
                  {!readOnly && (
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        disabled={pos === 0}
                        onClick={() => handleOrderMove(pos, -1)}
                        aria-label="Di chuyển lên"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={pos === arr.length - 1}
                        onClick={() => handleOrderMove(pos, 1)}
                        aria-label="Di chuyển xuống"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Detailed Explanation Feedback */}
      {showFeedback && (
        <div
          className={`space-y-2 rounded-xl border p-4 sm:p-5 ${
            isCorrect
              ? 'border-emerald-500/70 bg-emerald-50/80 dark:bg-emerald-950/35'
              : 'border-rose-500/70 bg-rose-50/80 dark:bg-rose-950/35'
          }`}
        >
          <div
            className={`flex items-center gap-2 text-sm font-bold ${
              isCorrect
                ? 'text-emerald-800 dark:text-emerald-300'
                : 'text-rose-800 dark:text-rose-300'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="h-5 w-5 shrink-0" />
            ) : (
              <XCircle className="h-5 w-5 shrink-0" />
            )}
            <span>{isCorrect ? 'Chính xác' : 'Chưa chính xác'}</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            <strong className="font-semibold text-slate-900 dark:text-white">
              Giải thích chi tiết:{' '}
            </strong>
            {q.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
