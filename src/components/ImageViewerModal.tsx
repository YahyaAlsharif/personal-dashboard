import { useRef } from 'react';
import { createPortal } from 'react-dom';

import { InteractiveViewerImage, type ViewerImage } from './InteractiveViewerImage';
import { useDialog } from './useDialog';

type ImageViewerModalProps = {
  image: ViewerImage | null;
  title: string;
  subtitle?: string;
  closeLabel: string;
  closeAriaLabel: string;
  controlsLabel: string;
  onClose: () => void;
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
  controlsLabel,
  onClose,
  navigation,
}: ImageViewerModalProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useDialog(Boolean(image), onClose, dialogRef, closeButtonRef);

  if (!image) {
    return null;
  }

  // Portalled so a transformed ancestor (the reveal animation) cannot trap the overlay.
  return createPortal(
    <div
      className="dialog-backdrop fixed inset-0 z-50 flex touch-none items-center justify-center overscroll-contain bg-black/70 p-3 sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="image-viewer-title"
        onKeyDown={(event) => {
          if (!navigation || event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

          event.preventDefault();
          // Stepping remounts the viewport so the next image always opens fitted.
          if (event.target instanceof HTMLElement && event.target.classList.contains('image-viewer-viewport')) {
            closeButtonRef.current?.focus();
          }
          const forwardKey = document.documentElement.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
          navigation.step(event.key === forwardKey ? 1 : -1);
        }}
        className="dialog-panel flex h-[min(92dvh,56rem)] w-full max-w-[75rem] flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-card-strong)] shadow-2xl shadow-black/30"
      >
        <header className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h2 id="image-viewer-title" aria-live={navigation ? 'polite' : undefined} className="text-base font-semibold text-[var(--color-heading)] sm:text-lg">
              {title}
            </h2>
            {subtitle ? <p className="mt-1 type-meta">{subtitle}</p> : null}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label={closeAriaLabel}
            onClick={onClose}
            className="btn btn-secondary shrink-0"
          >
            <span dir="auto" className="localized-inline">{closeLabel}</span>
          </button>
        </header>

        <div className="image-viewer-body flex min-h-0 flex-1 bg-[var(--color-ink-soft)] p-2 sm:p-4">
          <InteractiveViewerImage key={image.src} image={image} controlsLabel={controlsLabel} />
          {navigation ? (
            <>
              <button
                type="button"
                className="evidence-arrow evidence-arrow--previous"
                aria-label={navigation.previousLabel}
                onClick={() => navigation.step(-1)}
              >
                <span aria-hidden="true" />
              </button>
              <button
                type="button"
                className="evidence-arrow evidence-arrow--next"
                aria-label={navigation.nextLabel}
                onClick={() => navigation.step(1)}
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
