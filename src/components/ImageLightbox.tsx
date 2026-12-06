import { useEffect, useState } from 'react';
import { ImageOff, X, ZoomIn, ZoomOut } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUrl';

export interface LightboxImage {
  url: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setZoomed(false);
    setFailed(false);
  }, [image?.url]);

  useEffect(() => {
    if (!image) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption || image.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 sm:p-6 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl"
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              {image.caption || image.alt}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Nhấn vào ảnh để phóng to/thu nhỏ · Nhấn ESC hoặc ra ngoài để đóng
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {!failed && (
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5" />
                    <span>Thu vừa khung</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>Phóng to 150%</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình xem ảnh"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 dark:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-slate-600 whitespace-nowrap"
            >
              <X className="h-3.5 w-3.5" />
              <span>Đóng</span>
            </button>
          </div>
        </div>

        {/* Crisp White Surface Backdrop for Textbook Visuals */}
        <div className="flex-1 overflow-auto bg-slate-100 dark:bg-slate-950 p-4 sm:p-6">
          <div className="mx-auto flex min-h-full items-center justify-center">
            {failed ? (
              <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center">
                <ImageOff className="h-8 w-8 text-slate-400" />
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Không thể tải hình ảnh minh họa
                </p>
                <p className="max-w-md text-xs text-slate-500 dark:text-slate-400">
                  {image.alt}
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs">
                <img
                  src={resolveAssetUrl(image.url)}
                  alt={image.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setFailed(true)}
                  onClick={() => setZoomed((z) => !z)}
                  className={`block rounded-lg transition-transform duration-200 ${
                    zoomed
                      ? 'max-w-none w-[140%] sm:w-[150%] cursor-zoom-out'
                      : 'max-h-[72vh] w-auto max-w-full object-contain cursor-zoom-in'
                  }`}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
