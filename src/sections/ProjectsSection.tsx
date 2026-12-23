import type { ComponentType } from 'react';

import { LinkRow } from '../components/LinkRow';
import { ProjectFigurePanel } from '../components/ProjectFigurePanel';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/useLanguage';
import { localizedContent } from '../data/content';
import type { Project } from '../data/content';
import { CohortDemo } from '../demos/CohortDemo';
import { OnKithDemo } from '../demos/OnKithDemo';

/** Projects a visitor can try right here, by project id. */
const demos: Record<string, ComponentType> = {
  'project-cohort': CohortDemo,
  'project-onkith': OnKithDemo,
};

type ProjectCardProps = {
  project: Project;
  roleLabel: string;
  detailsLabel: string;
  externalLinkLabel: string;
};

/**
 * Projects with visual evidence use a wide card: the summary sits beside the
 * detailed points and the figure spans the full width underneath, where charts
 * stay readable. Where there is something to try, that takes the place of the
 * points, which fold away below it. Projects without a figure stay compact.
 */
function ProjectCard({ project, roleLabel, detailsLabel, externalLinkLabel }: ProjectCardProps) {
  const isWide = Boolean(project.figures);
  const Demo = project.id ? demos[project.id] : undefined;
  const classNames = isWide ? 'project-card project-card--wide' : 'project-card';
  const role = project.role && `${roleLabel}: ${project.role}`;
  const metadata = [project.status, role].filter(Boolean).join(' · ');

  const points = (
    <ul className="point-list type-prose">
      {project.points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );

  return (
    <article id={project.id} className={classNames}>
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

      <div className="project-card-body">
        <div className="project-card-summary">
          <p className="project-card-description type-lead">{project.description}</p>
          {isWide ? (
            <ProjectCardLinks project={project} externalLinkLabel={externalLinkLabel} />
          ) : null}
        </div>

        {Demo ? <Demo /> : points}

        {isWide ? null : (
          <ProjectCardLinks project={project} externalLinkLabel={externalLinkLabel} />
        )}
      </div>

      {Demo ? (
        <details className="project-details">
          <summary>{detailsLabel}</summary>
          {points}
        </details>
      ) : null}
      {project.figures ? <ProjectFigurePanel figures={project.figures} /> : null}
    </article>
  );
}

type ProjectCardLinksProps = {
  project: Project;
  externalLinkLabel: string;
};

function ProjectCardLinks({ project, externalLinkLabel }: ProjectCardLinksProps) {
  return (
    <div className="grid gap-3.5">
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
  );
}

export function ProjectsSection() {
  const { language } = useLanguage();
  const { projects, externalLinkLabel } = localizedContent[language];
  // What can be tried comes first; the sort is stable, so the rest keeps its order.
  const withEvidence = projects.items
    .filter((project) => project.figures)
    .sort((a, b) => Number((b.id ?? '') in demos) - Number((a.id ?? '') in demos));
  const compact = projects.items.filter((project) => !project.figures);

  return (
    <section id="projects" className="section section-band">
      <div className="page-container">
        <SectionHeading title={projects.title} lede={projects.lede} />

        <div className="project-stack">
          {withEvidence.map((project) => (
            <ProjectCard
              key={project.id ?? project.name}
              project={project}
              roleLabel={projects.roleLabel}
              detailsLabel={projects.detailsLabel}
              externalLinkLabel={externalLinkLabel}
            />
          ))}

          <div className="project-pair">
            {compact.map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
                roleLabel={projects.roleLabel}
              detailsLabel={projects.detailsLabel}
                externalLinkLabel={externalLinkLabel}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
