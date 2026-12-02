import { Link } from 'react-router';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Section } from '../../components/common/Section';
import { Badges, ProjectDevice } from '../../components/ui/ProjectDevice';
import { projects } from '../../data/projects';
import { profile } from '../../data/profile';
import { moveLight } from '../Hero';

export default function Projects() {
  return (
    <Section
      id="projects"
      label="Featured projects"
      title="Selected Work. Real-World Impact."
    >
      <div className="project-grid">
        {projects.map((project, i) => (
          <article
            key={project.slug}
            className="panel project-card reveal"
            onPointerMove={moveLight}
          >
            <Link
              className="project-image"
              to={'/projects/' + project.slug}
              aria-label={`View case study for ${project.name}`}
            >
              <ProjectDevice project={project} />
              <span className="project-index">0{i + 1}</span>
            </Link>
            <div className="project-info">
              <p className="mono accent">{project.category}</p>
              <h3>
                <Link
                  className="project-title-link"
                  to={'/projects/' + project.slug}
                >
                  {project.name}
                </Link>
              </h3>
              <p className="project-role">{profile.role}</p>
              <p className="project-overview">{project.overview}</p>
              <p>{project.contribution}</p>
              <Badges items={project.stack} />
              <div className="project-actions">
                <Link className="text-link" to={'/projects/' + project.slug}>
                  View case study <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <a
                  className="text-link project-live-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit live site <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
