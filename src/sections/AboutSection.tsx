import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/useLanguage';
import { localizedContent, portraitSrc } from '../data/content';

export function AboutSection() {
  const { language } = useLanguage();
  const { hero, about, skills } = localizedContent[language];

  return (
    <section id="about" className="section">
      <div className="page-container">
        <div className="about-layout">
          <figure className="about-portrait">
            <img src={portraitSrc} alt={hero.profileAlt} width="800" height="1000" className="portrait" />
            <figcaption className="type-meta">{hero.profileLocation}</figcaption>
          </figure>
          <div>
            <SectionHeading title={about.title} />
            <div className="about-text">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-lead">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <h3 className="type-title skills-title">{skills.title}</h3>
        <div className="skill-rows">
          {skills.groups.map((group) => (
            <div key={group.title} className="skill-row">
              <h4 className="skill-row-title">{group.title}</h4>
              <ul className="inline-list">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <bdi>{skill}</bdi>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
