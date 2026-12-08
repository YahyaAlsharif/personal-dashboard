import { useState } from 'react';

import { useLanguage } from '../context/useLanguage';
import { localizedContent } from '../data/content';
import type { ProjectFigure } from '../data/content';
import { ImageViewerModal } from './ImageViewerModal';

type ProjectFigurePanelProps = {
  figures: [ProjectFigure, ...ProjectFigure[]];
};

const thumbnailsPerPage = 4;

export function ProjectFigurePanel({ figures }: ProjectFigurePanelProps) {
  const [isEnlarged, setIsEnlarged] = useState(false);
  const [selected, setSelected] = useState(0);
  const [thumbnailStart, setThumbnailStart] = useState(0);
  const { language } = useLanguage();
  const { figureViewer } = localizedContent[language];
  const figure = figures[selected];
  const isGallery = figures.length > 1;
  const hasThumbnailPages = figures.length > thumbnailsPerPage;
  const frameClass = isGallery ? 'evidence-figure--gallery' : figure.isPhoto ? 'evidence-figure--photo' : '';

  function selectFromViewer(step: number) {
    const next = (selected + step + figures.length) % figures.length;
    setSelected(next);
    setThumbnailStart(Math.floor(next / thumbnailsPerPage) * thumbnailsPerPage);
  }

  return (
    <figure className={`evidence-figure ${frameClass}`}>
      <div className="evidence-frame">
        <img
          src={figure.previewSrc ?? figure.src}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          loading="lazy"
          className="evidence-image"
        />
      </div>
      {isGallery ? (
        <div className="evidence-thumbnails" role="group" aria-label={figureViewer.thumbnails}>
          {hasThumbnailPages ? (
            <button
              type="button"
              className="evidence-arrow evidence-arrow--previous"
              aria-label={figureViewer.previousThumbnails}
              aria-disabled={thumbnailStart === 0}
              onClick={() => {
                if (thumbnailStart > 0) setThumbnailStart(thumbnailStart - thumbnailsPerPage);
              }}
            >
              <span aria-hidden="true" />
            </button>
          ) : null}
          <div className="evidence-thumbnail-grid">
            {figures.slice(thumbnailStart, thumbnailStart + thumbnailsPerPage).map((item, index) => (
              <button
                key={item.src}
                type="button"
                className="evidence-thumbnail"
                aria-label={item.caption}
                aria-pressed={selected === thumbnailStart + index}
                onClick={() => setSelected(thumbnailStart + index)}
              >
                <img src={item.thumbnailSrc} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          {hasThumbnailPages ? (
            <button
              type="button"
              className="evidence-arrow evidence-arrow--next"
              aria-label={figureViewer.nextThumbnails}
              aria-disabled={thumbnailStart + thumbnailsPerPage >= figures.length}
              onClick={() => {
                if (thumbnailStart + thumbnailsPerPage < figures.length) {
                  setThumbnailStart(thumbnailStart + thumbnailsPerPage);
                }
              }}
            >
              <span aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
      <figcaption className="evidence-caption">
        <span className="evidence-caption-text type-meta" aria-live={isGallery ? 'polite' : undefined}>
          {figure.caption}
        </span>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setIsEnlarged(true)}
          className="evidence-zoom"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          >
            <path d="M15 3h6v6" />
            <path d="M9 21H3v-6" />
            <path d="m21 3-7 7" />
            <path d="m3 21 7-7" />
          </svg>
          <span dir="auto" className="localized-inline">
            {figureViewer.open}
          </span>
        </button>
      </figcaption>

      <ImageViewerModal
        image={isEnlarged ? figure : null}
        title={figure.caption}
        closeLabel={figureViewer.closeButton}
        closeAriaLabel={figureViewer.closeAriaLabel}
        onClose={() => setIsEnlarged(false)}
        zoom={isGallery ? { inLabel: figureViewer.zoomIn, outLabel: figureViewer.zoomOut } : undefined}
        navigation={isGallery ? {
          previousLabel: figureViewer.previousImage,
          nextLabel: figureViewer.nextImage,
          step: selectFromViewer,
        } : undefined}
      />
    </figure>
  );
}
