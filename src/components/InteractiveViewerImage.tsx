import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';

export type ViewerImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type Point = { x: number; y: number };
const center = { x: 0, y: 0 };
const fitted = { ...center, scale: 1 };
const maxScale = 8;
const keyboardPan: Partial<Record<string, Point>> = {
  ArrowLeft: { x: 48, y: 0 },
  ArrowRight: { x: -48, y: 0 },
  ArrowUp: { x: 0, y: 48 },
  ArrowDown: { x: 0, y: -48 },
};

function pinch([first, second]: Point[]) {
  return {
    center: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
    distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
  };
}

export function InteractiveViewerImage({ image, controlsLabel }: { image: ViewerImage; controlsLabel: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const [view, setView] = useState(fitted);

  const adjustView = useCallback((factor: number, from = center, to = from) => {
    const viewport = viewportRef.current;
    const picture = imageRef.current;
    if (!viewport || !picture) return;

    const { clientWidth, clientHeight } = viewport;
    const { offsetWidth, offsetHeight } = picture;
    if (!offsetWidth || !offsetHeight) return;

    setView((current) => {
      const scale = Math.min(maxScale, Math.max(1, current.scale * factor));
      if (scale === 1) return fitted;

      // Keep the point under the wheel or pinch center stationary until it reaches an edge.
      const ratio = scale / current.scale;
      const limitX = Math.max(0, (offsetWidth * scale - clientWidth) / 2);
      const limitY = Math.max(0, (offsetHeight * scale - clientHeight) / 2);
      const x = Math.max(-limitX, Math.min(limitX, to.x - (from.x - current.x) * ratio));
      const y = Math.max(-limitY, Math.min(limitY, to.y - (from.y - current.y) * ratio));
      return x === current.x && y === current.y && scale === current.scale ? current : { x, y, scale };
    });
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    function onWheel(event: WheelEvent) {
      event.preventDefault();
      if (!viewport || !event.deltaY) return;
      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
      adjustView(Math.exp(-event.deltaY * units * 0.002), relativePoint(viewport, event));
    }

    // Cancel the browser's swipe so it does not consume the next tap on a gallery arrow.
    function onTouchMove(event: TouchEvent) {
      event.preventDefault();
    }

    const resize = new ResizeObserver(() => adjustView(1));
    resize.observe(viewport);
    viewport.addEventListener('wheel', onWheel, { passive: false });
    viewport.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      viewport.removeEventListener('wheel', onWheel);
      viewport.removeEventListener('touchmove', onTouchMove);
      resize.disconnect();
    };
  }, [adjustView]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || pointers.current.size >= 2) return;
    pointers.current.set(event.pointerId, relativePoint(event.currentTarget, event));
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;

    const next = relativePoint(event.currentTarget, event);
    if (pointers.current.size === 2) {
      const before = pinch([...pointers.current.values()]);
      pointers.current.set(event.pointerId, next);
      const after = pinch([...pointers.current.values()]);
      adjustView(after.distance / before.distance, before.center, after.center);
    } else {
      pointers.current.set(event.pointerId, next);
      adjustView(1, previous, next);
    }
  }

  function releasePointer(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const pan = keyboardPan[event.key];
    if (event.key === '+' || event.key === '=') adjustView(1.25);
    else if (event.key === '-') adjustView(0.8);
    else if (event.key === '0') setView(fitted);
    else if (pan && view.scale > 1) adjustView(1, center, pan);
    else return;

    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <div
      ref={viewportRef}
      className="image-viewer-viewport focus-ring"
      role="group"
      aria-label={controlsLabel}
      tabIndex={0}
      data-zoomed={view.scale > 1}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={releasePointer}
      onPointerCancel={releasePointer}
      onLostPointerCapture={releasePointer}
    >
      <img
        ref={imageRef}
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        draggable={false}
        className="image-viewer-image"
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
      />
    </div>
  );
}

function relativePoint(viewport: HTMLElement, event: { clientX: number; clientY: number }): Point {
  const frame = viewport.getBoundingClientRect();
  return { x: event.clientX - frame.left - frame.width / 2, y: event.clientY - frame.top - frame.height / 2 };
}
