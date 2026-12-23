import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';

import { Dotted } from '../components/Dotted';
import { ExternalLink } from '../components/ExternalLink';
import { MakkahTime } from '../components/MakkahTime';
import { Reveal } from '../components/Reveal';
import { useMediaQuery } from '../components/useMediaQuery';
import { useLanguage } from '../context/useLanguage';
import { localizedContent, portraitSrc } from '../data/content';

/**
 * The first screen belongs to Makkah at night, in the light theme too, so it
 * carries the dark tokens itself. A pointer over the city brings up
 * the lamps under it, and "See the view" clears everything else out of the way.
 */
export function IntroSection() {
  const renderVideo = useMediaQuery('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [isViewing, setIsViewing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lanternRef = useRef<HTMLSpanElement>(null);
  const { language } = useLanguage();
  const { hero, externalLinkLabel } = localizedContent[language];
  const heroVideoSrc = `${import.meta.env.BASE_URL}hero/makkah-clock-tower.mp4`;
  const heroPosterSrc = `${import.meta.env.BASE_URL}hero/makkah-clock-tower-poster.jpg`;
  const internalLinks = hero.links.filter((link) => !link.external);
  const externalLinks = hero.links.filter((link) => link.external);

  const toggleVideo = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      // Playback can be refused (for example by power-saving modes); the
      // button simply stays on "play".
      video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  };

  const moveLantern = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !lanternRef.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    lanternRef.current.style.translate = `${event.clientX - box.left}px ${event.clientY - box.top}px`;
  };

  useEffect(() => {
    if (!isViewing) return undefined;
    const leave = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsViewing(false);
    };
    document.addEventListener('keydown', leave);
    return () => document.removeEventListener('keydown', leave);
  }, [isViewing]);

  return (
    <div className="intro-shell" data-theme="dark" data-viewing={isViewing || undefined} onPointerMove={moveLantern}>
      <div aria-hidden="true" className="intro-backdrop">
        <div className="intro-backdrop-lights">
          {renderVideo ? (
            <video
              ref={videoRef}
              onPlay={() => setIsVideoPaused(false)}
              onPause={() => setIsVideoPaused(true)}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={heroPosterSrc}
              className="intro-backdrop-media"
            >
              <source src={heroVideoSrc} type="video/mp4" />
            </video>
          ) : (
            <img
              src={heroPosterSrc}
              alt=""
              width="1280"
              height="720"
              className="intro-backdrop-media"
            />
          )}
        </div>
        <span className="intro-backdrop-veil" />
        <span ref={lanternRef} className="intro-lantern" />
      </div>

      <div className="page-container intro-grid">
        <section id="top" className="intro-hero" inert={isViewing}>
          <Reveal as="h1" className="type-display">
            <Dotted>{hero.title}</Dotted>
          </Reveal>
          <Reveal as="p" delay={90} className="hero-role">
            <span dir="auto" className="localized-inline">
              {hero.proof}
            </span>
          </Reveal>
          <Reveal as="p" delay={150} className="hero-intro type-lead">
            {hero.intro}
          </Reveal>
          <Reveal as="div" delay={210} className="hero-actions">
            {/* In-page destinations are buttons; profiles elsewhere stay quiet links. */}
            <div className="hero-buttons">
              {internalLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`btn ${index === 0 ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <span dir="auto" className="localized-inline">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>
            <div className="hero-links">
              {externalLinks.map((link) => (
                <ExternalLink
                  key={link.href}
                  href={link.href}
                  newTabLabel={externalLinkLabel}
                  className="quiet-link"
                >
                  <span dir="auto" className="localized-inline">
                    {link.label}
                  </span>
                </ExternalLink>
              ))}
            </div>
          </Reveal>
        </section>

        <Reveal as="div" delay={180} className="intro-portrait">
          <figure className="profile-frame" inert={isViewing}>
            <img
              src={portraitSrc}
              alt={hero.profileAlt}
              width="800"
              height="1000"
              fetchPriority="high"
              className="profile-frame-image"
            />
            <figcaption className="profile-frame-caption type-meta">
              <span dir="auto" className="localized-inline">
                {hero.profileLocation}
              </span>
              <MakkahTime />
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="page-container intro-controls">
        <button
          type="button"
          onClick={() => setIsViewing(!isViewing)}
          className="btn btn-secondary intro-view"
        >
          {isViewing ? hero.view.close : hero.view.open}
        </button>
        {/* The looping backdrop runs longer than five seconds, so it can be paused (WCAG 2.2.2). */}
        {renderVideo ? (
          <button
            type="button"
            aria-label={isVideoPaused ? hero.video.play : hero.video.pause}
            title={isVideoPaused ? hero.video.play : hero.video.pause}
            onClick={toggleVideo}
            className="icon-button"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="currentColor"
            >
              {isVideoPaused ? (
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              ) : (
                <>
                  <rect x="6.5" y="5" width="4" height="14" rx="1" />
                  <rect x="13.5" y="5" width="4" height="14" rx="1" />
                </>
              )}
            </svg>
          </button>
        ) : null}
      </div>
    </div>
  );
}
