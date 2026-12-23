import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';

import { useLanguage } from '../context/useLanguage';
import { playContent } from '../data/play';
import {
  anchorOf,
  dotOffset,
  dotPath,
  hasRoom,
  home,
  isSame,
  ownName,
  penPaths,
  positionsFor,
  readWord,
  slots,
  strokes,
  words,
} from './lettering';
import type { Place, Slot } from './lettering';

const CEILING = -1200;
const FLOOR = 1190;
const LEFT_WALL = 170;
const RIGHT_WALL = 4040;
/** How far from a letter a dot may land and still be caught by it. */
const REACH = 560;
const DOT_WIDTH = 345;

const homePositions = positionsFor(home, [1, 0, 1, 0]);

type Body = { x: number; y: number; vx: number; vy: number; held: boolean };

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export function NameStage() {
  const { language } = useLanguage();
  const copy = playContent[language].name;
  const [places, setPlaces] = useState<Place[]>(home);
  const [found, setFound] = useState<string[]>([ownName]);
  const [touched, setTouched] = useState(false);

  const svgRef = useRef<SVGSVGElement>(null);
  const dotRefs = useRef<(SVGGElement | null)[]>([]);
  const frame = useRef(0);
  const placesRef = useRef(places);
  const targets = useRef(homePositions);
  const bodies = useRef<Body[]>(
    homePositions.map((point) => ({ x: point![0], y: point![1], vx: 0, vy: 0, held: false })),
  );
  const drag = useRef({ dot: -1, dx: 0, dy: 0, time: 0, travelled: 0 });

  const paint = useCallback(() => {
    bodies.current.forEach((body, index) => {
      dotRefs.current[index]?.setAttribute('transform', `translate(${body.x.toFixed(1)} ${body.y.toFixed(1)})`);
    });
  }, []);

  const run = useCallback(() => {
    if (frame.current) return;
    let previous = performance.now();

    const step = (now: number) => {
      // Fixed small steps keep the spring stable when frames are dropped.
      let elapsed = Math.min(0.05, (now - previous) / 1000);
      previous = now;
      let isMoving = false;

      while (elapsed > 0) {
        const dt = Math.min(elapsed, 1 / 240);
        elapsed -= dt;
        isMoving = false;

        bodies.current.forEach((body, index) => {
          if (body.held) {
            isMoving = true;
            return;
          }

          const target = targets.current[index];

          if (target) {
            // Seated: a stiff spring that rings once or twice.
            body.vx += ((target[0] - body.x) * 260 - body.vx * 17) * dt;
            body.vy += ((target[1] - body.y) * 260 - body.vy * 17) * dt;
          } else {
            // Loose: it falls, bounces and slides to a stop.
            body.vy += 11000 * dt;
            if (body.y >= FLOOR && body.vy >= 0) {
              body.y = FLOOR;
              body.vy = body.vy > 700 ? body.vy * -0.42 : 0;
              body.vx *= Math.exp(-7 * dt);
            }
            if (body.x < LEFT_WALL || body.x > RIGHT_WALL) {
              body.x = Math.max(LEFT_WALL, Math.min(RIGHT_WALL, body.x));
              body.vx *= -0.5;
            }
            if (body.y < CEILING) {
              body.y = CEILING;
              body.vy *= -0.4;
            }
            // Two dots never lie on top of each other.
            bodies.current.forEach((other, otherIndex) => {
              if (otherIndex <= index || targets.current[otherIndex] || other.held) return;
              const overlap = DOT_WIDTH - Math.abs(body.x - other.x);
              if (overlap <= 1 || Math.abs(body.y - other.y) > DOT_WIDTH) return;
              const push = (body.x <= other.x ? -1 : 1) * Math.min(overlap, 2600 * dt);
              body.x += push;
              other.x -= push;
              isMoving = true;
            });
          }

          body.x += body.vx * dt;
          body.y += body.vy * dt;

          const isSettled = target
            ? Math.abs(target[0] - body.x) + Math.abs(target[1] - body.y) < 1
            : body.y >= FLOOR;
          if (!isSettled || Math.abs(body.vx) + Math.abs(body.vy) > 12) isMoving = true;
        });
      }

      paint();
      frame.current = isMoving ? requestAnimationFrame(step) : 0;
    };

    frame.current = requestAnimationFrame(step);
  }, [paint]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  useLayoutEffect(() => {
    placesRef.current = places;
    targets.current = positionsFor(places, bodies.current.map((body) => body.x));
    // Lets the page's own test read what the name currently says.
    document.documentElement.dataset.word = readWord(places) ?? '';

    if (prefersReducedMotion()) {
      let resting = 0;
      bodies.current.forEach((body, index) => {
        const target = targets.current[index];
        body.x = target ? target[0] : 2100 + resting++ * 380;
        body.y = target ? target[1] : FLOOR;
        body.vx = body.vy = 0;
      });
      paint();
    } else {
      run();
    }
  }, [places, paint, run]);

  const move = (dot: number, place: Place) => {
    const next = placesRef.current.map((current, index) => (index === dot ? place : current));
    const word = readWord(next);
    setTouched(true);
    if (word && words[word]) {
      setFound((current) => (current.includes(word) ? current : [...current, word]));
    }
    setPlaces(next);
  };

  /** A tap: a seated dot falls off, a fallen one goes back to a gap in the name. */
  const tap = (dot: number) => {
    if (placesRef.current[dot]) {
      move(dot, null);
      return;
    }
    const gap = home.find((slot, index) => {
      const needed = home.slice(0, index + 1).filter((other) => isSame(other, slot)).length;
      return placesRef.current.filter((place) => isSame(place, slot)).length < needed;
    });
    move(dot, gap && hasRoom(placesRef.current, dot, gap as Slot) ? gap : null);
  };

  const toStage = (event: PointerEvent) => {
    const matrix = svgRef.current?.getScreenCTM();
    if (!matrix) return null;
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  };

  const onPointerDown = (event: PointerEvent<SVGGElement>, dot: number) => {
    const point = toStage(event);
    if (!point || event.button !== 0) return;
    const body = bodies.current[dot];
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { dot, dx: body.x - point.x, dy: body.y - point.y, time: event.timeStamp, travelled: 0 };
    body.held = true;
    body.vx = body.vy = 0;
    run();
  };

  const onPointerMove = (event: PointerEvent<SVGGElement>, dot: number) => {
    const point = toStage(event);
    if (!point || drag.current.dot !== dot) return;
    const body = bodies.current[dot];
    const x = point.x + drag.current.dx;
    const y = point.y + drag.current.dy;
    const dt = Math.max(1, event.timeStamp - drag.current.time) / 1000;
    drag.current.travelled += Math.hypot(x - body.x, y - body.y);
    drag.current.time = event.timeStamp;
    body.vx = clamp(body.vx * 0.5 + ((x - body.x) / dt) * 0.5, 9000);
    body.vy = clamp(body.vy * 0.5 + ((y - body.y) / dt) * 0.5, 9000);
    body.x = x;
    body.y = y;
  };

  const release = (event: PointerEvent<SVGGElement>, dot: number) => {
    if (drag.current.dot !== dot) return;
    const body = bodies.current[dot];
    const { travelled, time } = drag.current;
    drag.current.dot = -1;
    body.held = false;

    if (event.type === 'pointerup' && travelled < 60) {
      tap(dot);
      return;
    }
    // Holding still before letting go is a drop, not a throw.
    if (event.timeStamp - time > 90) body.vx = body.vy = 0;

    const landing = { x: body.x + body.vx * 0.07, y: body.y + body.vy * 0.07 };
    const catcher = slots
      .filter((slot) => hasRoom(placesRef.current, dot, slot))
      .map((slot) => ({ slot, distance: Math.hypot(anchorOf(slot)[0] - landing.x, anchorOf(slot)[1] - landing.y) }))
      .sort((a, b) => a.distance - b.distance)[0];

    move(dot, catcher && catcher.distance < REACH ? catcher.slot : null);
  };

  const onKeyDown = (event: KeyboardEvent<SVGGElement>, dot: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      tap(dot);
      return;
    }

    const steps: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const direction = steps[event.key];
    if (!direction) return;
    event.preventDefault();

    const { x, y } = bodies.current[dot];
    const current = placesRef.current[dot];
    const from = current ? anchorOf(current) : ([x, y] as const);
    const next = slots
      .filter((slot) => !isSame(slot, current) && hasRoom(placesRef.current, dot, slot))
      .map((slot) => {
        const [slotX, slotY] = anchorOf(slot);
        const along = (slotX - from[0]) * direction[0] + (slotY - from[1]) * direction[1];
        const across = Math.abs((slotX - from[0]) * direction[1]) + Math.abs((slotY - from[1]) * direction[0]);
        return { slot, along, cost: along + across * 2 };
      })
      .filter(({ along }) => along > 80)
      .sort((a, b) => a.cost - b.cost)[0];

    if (next) move(dot, next.slot);
  };

  const word = readWord(places);
  const meaning = word ? words[word] : undefined;
  const loose = places.filter((place) => place === null).length;
  const isHome = word === ownName;

  const caption = meaning ? meaning[language] : loose === 4 ? copy.bare : word ? copy.unknown : copy.unreadable;

  return (
    <div className="name-stage" data-alive={meaning ? '' : undefined}>
      <svg
        ref={svgRef}
        viewBox="-20 -1320 4260 2720"
        className="name-svg"
        role="group"
        aria-label={copy.label}
      >
        <defs>
          <mask id="pen" maskUnits="userSpaceOnUse" x="-100" y="-1400" width="4500" height="2900">
            {penPaths.map((path) => (
              <path key={path} className="name-pen" d={path} pathLength={1} />
            ))}
          </mask>
        </defs>
        <g className="name-strokes" mask="url(#pen)" aria-hidden="true">
          {strokes.map((stroke) => (
            <path key={stroke} d={stroke} />
          ))}
        </g>
        {homePositions.map((point, index) => (
          <g
            key={index}
            ref={(element) => {
              dotRefs.current[index] = element;
            }}
            transform={`translate(${point![0]} ${point![1]})`}
            role="button"
            tabIndex={0}
            aria-label={copy.dot(index + 1, places[index])}
            className="name-dot"
            onPointerDown={(event) => onPointerDown(event, index)}
            onPointerMove={(event) => onPointerMove(event, index)}
            onPointerUp={(event) => release(event, index)}
            onPointerCancel={(event) => release(event, index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <g className={`name-drop name-drop--${index + 1}`}>
              <circle r="250" className="name-hit" />
              <path d={dotPath} transform={dotOffset} />
            </g>
          </g>
        ))}
      </svg>

      <div className="name-reading">
        <p aria-live="polite" className="name-caption">
          <bdi lang="ar" className="name-word">
            {meaning?.vowelled ?? word ?? '؟'}
          </bdi>
          <span>{touched ? caption : copy.invite}</span>
        </p>
        <p className="name-tools">
          {found.length > 1 ? (
            <span className="name-count">{copy.found(found.length, Object.keys(words).length)}</span>
          ) : null}
          {isHome ? null : (
            <button type="button" className="name-reset" onClick={() => setPlaces(home)}>
              {copy.reset}
            </button>
          )}
        </p>
      </div>
    </div>
  );
}
