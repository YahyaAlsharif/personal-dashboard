import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { useDialog } from './useDialog';

export type ViewerImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type ImageViewerModalProps = {
  image: ViewerImage | null;
  title: string;
  subtitle?: string;
  closeLabel: string;
  closeAriaLabel: string;
  onClose: () => void;
  zoom?: { inLabel: string; outLabel: string };
  navigation?: {
    previousLabel: string;
    nextLabel: string;
    step: (direction: number) => void;
  };
};

export function ImageViewerModal({
  image,
  title,
  subtitle,
  closeLabel,
  closeAriaLabel,
  onClose,
  zoom,
  navigation,
}: ImageViewerModalProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  function close() {
    setIsZoomed(false);
    onClose();
  }

  function step(direction: number) {
    setIsZoomed(false);
    navigation?.step(direction);
  }

  useDialog(Boolean(image), close, dialogRef, closeButtonRef);

  if (!image) {
    return null;
  }

  // Portalled so a transformed ancestor (the reveal animation) cannot trap the overlay.
  return createPortal(
    <div
      className="dialog-backdrop fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-black/70 p-3 sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          close();
        }
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="image-viewer-title"
        onKeyDown={(event) => {
          if (!navigation || isZoomed || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;

          event.preventDefault();
          const forwardKey = document.documentElement.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
          step(event.key === forwardKey ? 1 : -1);
        }}
        className={`dialog-panel flex max-h-[92vh] w-full max-w-[min(100%,110rem)] flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-card-strong)] shadow-2xl shadow-black/30 ${navigation ? 'sm:w-[min(100%,75rem)]' : 'sm:w-auto'}`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h2 id="image-viewer-title" aria-live={navigation ? 'polite' : undefined} className="text-base font-semibold text-[var(--color-heading)] sm:text-lg">
              {title}
            </h2>
            {subtitle ? <p className="mt-1 type-meta">{subtitle}</p> : null}
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2 sm:flex-row">
            <button
              ref={closeButtonRef}
              type="button"
              aria-label={closeAriaLabel}
              onClick={close}
              className="btn btn-secondary"
            >
              <span dir="auto" className="localized-inline">{closeLabel}</span>
            </button>
            {zoom ? (
              <button type="button" onClick={() => setIsZoomed(!isZoomed)} className="btn btn-secondary">
                <span dir="auto" className="localized-inline">{isZoomed ? zoom.outLabel : zoom.inLabel}</span>
              </button>
            ) : null}
          </div>
        </header>

        <div className="image-viewer-body flex min-h-0 flex-1 justify-center bg-[var(--color-ink-soft)] p-2 sm:p-4">
          <div
            className={`image-viewer-scroll${isZoomed ? ' image-viewer-scroll--zoomed' : ''}`}
            tabIndex={isZoomed ? 0 : undefined}
          >
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              style={isZoomed ? { width: Math.min(image.width ?? 1920, 1920) } : undefined}
              className="image-viewer-image"
            />
          </div>
          {navigation ? (
            <>
              <button
                type="button"
                className="evidence-arrow evidence-arrow--previous"
                aria-label={navigation.previousLabel}
                onClick={() => step(-1)}
              >
                <span aria-hidden="true" />
              </button>
              <button
                type="button"
                className="evidence-arrow evidence-arrow--next"
                aria-label={navigation.nextLabel}
                onClick={() => step(1)}
              >
                <span aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>
      </section>
    </div>,
    document.body,
  );
}
