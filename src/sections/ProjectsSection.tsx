import { LinkRow } from '../components/LinkRow';
import { PointList } from '../components/PointList';
import { ProjectFigurePanel } from '../components/ProjectFigurePanel';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/useLanguage';
import { localizedContent } from '../data/content';
import type { Project } from '../data/content';
import { OnKithDemo } from '../demos/OnKithDemo';

type ProjectCardProps = {
  project: Project;
  roleLabel: string;
  detailsLabel: string;
  externalLinkLabel: string;
  delay: number;
};

/** Short enough to read in place; everywhere else the details fold away. */
const openDetails = ['project-cohort', 'project-makkah-uat'];

/**
 * Named projects get a wide card with the story beside its evidence. The small
 * independent ones share a row and keep their evidence inside the details.
 */
function ProjectCard({ project, roleLabel, detailsLabel, externalLinkLabel, delay }: ProjectCardProps) {
  const isWide = Boolean(project.id);
  const role = project.role && `${roleLabel}: ${project.role}`;
  const metadata = [project.status, role].filter(Boolean).join(' · ');
  const figures = project.figures ? <ProjectFigurePanel figures={project.figures} /> : null;

  return (
    <Reveal
      as="article"
      id={project.id}
      delay={delay}
      className={isWide ? 'project-card project-card--wide' : 'project-card'}
    >
      <div className="project-card-summary">
        <header className="project-card-header">
          {project.brandMark ? (
            <img
              src={project.brandMark.src}
              alt={project.brandMark.alt}
              width="40"
              height="40"
              className="project-brand-mark"
            />
          ) : null}
          <div className="min-w-0">
            <h3 className="project-card-title type-title">{project.name}</h3>
            {metadata ? (
              <p dir="auto" className="localized-inline project-card-meta type-meta">{metadata}</p>
            ) : null}
          </div>
        </header>

        <p className="project-card-description type-prose">{project.description}</p>
        {project.id && openDetails.includes(project.id) ? (
          <PointList points={project.points} />
        ) : (
          <details className="project-details">
            <summary>{detailsLabel}</summary>
            <ul className="point-list type-prose">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {isWide ? null : figures}
          </details>
        )}

        <ul className="inline-list type-meta">
          {project.tags.map((tag) => (
            <li key={tag}>
              <bdi>{tag}</bdi>
            </li>
          ))}
        </ul>
        {project.links?.length ? (
          <LinkRow links={project.links} newTabLabel={externalLinkLabel} />
        ) : null}
      </div>
      {isWide ? figures : null}
      {project.id === 'project-onkith' ? <OnKithDemo /> : null}
    </Reveal>
  );
}

export function ProjectsSection() {
  const { language } = useLanguage();
  const { projects, externalLinkLabel } = localizedContent[language];
  const featured = projects.items.filter((project) => project.id);
  const independent = projects.items.filter((project) => !project.id);

  return (
    <section id="projects" className="section section-band">
      <div className="page-container">
        <SectionHeading title={projects.title} lede={projects.lede} />

        <div className="project-stack">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.id ?? project.name}
              project={project}
              roleLabel={projects.roleLabel}
              detailsLabel={projects.detailsLabel}
              externalLinkLabel={externalLinkLabel}
              delay={index * 60}
            />
          ))}

          <div className="project-row">
            {independent.map((project, index) => (
              <ProjectCard
                key={project.name}
                project={project}
                roleLabel={projects.roleLabel}
                detailsLabel={projects.detailsLabel}
                externalLinkLabel={externalLinkLabel}
                delay={index * 60}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
