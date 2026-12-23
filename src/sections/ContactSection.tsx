import { Dot } from '../components/Dot';
import { ExternalLink } from '../components/ExternalLink';
import { MakkahTime } from '../components/MakkahTime';
import { useDotAtWork } from '../components/useDotAtWork';
import { useLanguage } from '../context/useLanguage';
import { localizedContent } from '../data/content';

export function ContactSection() {
  const { language } = useLanguage();
  const { contact, externalLinkLabel } = localizedContent[language];
  const { ref, arrived } = useDotAtWork<HTMLElement>(4);

  return (
    <section ref={ref} id="contact" className="contact on-field" data-arrived={arrived ? '' : undefined}>
      <div className="page-container contact-layout">
        <div>
          <h2 className="contact-title">
            {contact.title}
            <Dot />
          </h2>
          <p className="type-lead">{contact.lede}</p>
          <MakkahTime />
        </div>

        <div className="contact-rows">
          {contact.options.map((option) => {
            // Email is the direct line, so it carries the single primary action.
            const buttonClassName = `btn ${option.external ? 'btn-secondary' : 'btn-primary'}`;
            const label = (
              <span dir="auto" className="localized-inline">
                {option.buttonText}
              </span>
            );

            return (
              <div key={option.title} className="contact-row">
                <div className="min-w-0">
                  <h3 dir="auto" className="localized-inline type-title">
                    {option.title}
                  </h3>
                  <p className="mt-1 type-meta">{option.description}</p>
                </div>
                <div>
                  {option.external ? (
                    <ExternalLink href={option.href} newTabLabel={externalLinkLabel} className={buttonClassName}>
                      {label}
                    </ExternalLink>
                  ) : (
                    <a href={option.href} className={buttonClassName}>
                      {label}
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
