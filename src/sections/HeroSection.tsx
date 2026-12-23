import { ExternalLink } from '../components/ExternalLink';
import { useLanguage } from '../context/useLanguage';
import { localizedContent } from '../data/content';
import { NameStage } from '../name/NameStage';

export function HeroSection() {
  const { language } = useLanguage();
  const { hero, externalLinkLabel } = localizedContent[language];

  return (
    <section id="top" className="hero on-field">
      <div className="page-container hero-inner">
        <NameStage />

        <div className="hero-copy">
          <div>
            <h1 className="type-display">{hero.title}</h1>
            <p className="hero-role">
              <span dir="auto" className="localized-inline">
                {hero.proof}
              </span>
            </p>
          </div>
          <div>
            <p className="type-lead">{hero.intro}</p>
            <div className="hero-actions">
              {hero.links.map((link, index) =>
                link.external ? (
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
                ) : (
                  <a key={link.href} href={link.href} className={`btn ${index === 0 ? 'btn-primary' : 'btn-secondary'}`}>
                    <span dir="auto" className="localized-inline">
                      {link.label}
                    </span>
                  </a>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
