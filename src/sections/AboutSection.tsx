import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/useLanguage';
import { localizedContent } from '../data/content';

/** Who I am beside what I work with. */
export function AboutSection() {
  const { language } = useLanguage();
  const { about, skills } = localizedContent[language];

  return (
    <section id="about" className="section section-band">
      <div className="page-container about-layout">
        <div>
          <SectionHeading title={about.title} />
          <div className="grid gap-4">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal as="p" key={paragraph} delay={index * 90} className="type-prose">
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading title={skills.title} />
          <div className="skill-rows">
            {skills.groups.map((group, index) => (
              <Reveal as="div" key={group.title} delay={index * 60} className="skill-row">
                <h3 className="skill-row-title">{group.title}</h3>
                <ul className="inline-list">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <bdi>{skill}</bdi>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
