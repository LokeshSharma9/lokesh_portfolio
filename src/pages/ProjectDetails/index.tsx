import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { Badges, ProjectDevice } from '../../components/ui/ProjectDevice';
import type { Project } from '../../components/ui/ProjectDevice';
import { projects } from '../../data/projects';
import { profile } from '../../data/profile';
import { useSeo } from '../../utils/seo';
import NotFound from '../NotFound';

function CaseStudy({ project, index }: { project: Project; index: number }) {
  const [screenshot, setScreenshot] = useState(0);
  const screenshotCount = project.screenshots.length;
  useSeo(
    project.name + ' — ' + profile.name,
    project.overview,
    '/projects/' + project.slug,
  );
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <div className="shell case-study">
      <Link className="text-link" to="/#projects">
        <ArrowLeft size={18} /> All projects
      </Link>
      <div className="case-hero">
        <div>
          <p className="eyebrow">
            <i />
            {project.category}
          </p>
          <h1>
            {project.name}
            <span>.</span>
          </h1>
          <p className="case-summary">{project.overview}</p>
          <p className="mono accent">{profile.role}</p>
          <Badges items={project.stack} />
          <div className="case-actions">
            <a
              className="button primary"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit live site <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <ProjectDevice project={project} />
      </div>
      <section className="case-content">
        <div>
          <h2>My responsibilities</h2>
          <p>{project.contribution}</p>
        </div>
        <div>
          <h2>Core features</h2>
          <ul>
            {project.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        {project.implementation && (
          <div className="case-implementation">
            <h2>Technical implementation</h2>
            <p>{project.implementation}</p>
          </div>
        )}
      </section>
      {screenshotCount > 0 && (
        <section className="case-gallery">
          <div className="section-heading">
            <h2>
              {project.platform === 'App'
                ? 'App screenshots.'
                : 'Platform screenshots.'}
            </h2>
          </div>
          <motion.div
            key={screenshot}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
          >
            <ProjectDevice project={project} screenshotIndex={screenshot} />
          </motion.div>
          {screenshotCount > 1 && (
            <div className="gallery-controls">
              <button
                className="icon-button"
                aria-label="Previous screenshot"
                onClick={() =>
                  setScreenshot(
                    (current) =>
                      (current + screenshotCount - 1) % screenshotCount,
                  )
                }
              >
                <ArrowLeft size={18} />
              </button>
              <span className="mono" aria-live="polite">
                {screenshot + 1} / {screenshotCount} ·{' '}
                {project.screenshots[screenshot].label}
              </span>
              <button
                className="icon-button"
                aria-label="Next screenshot"
                onClick={() =>
                  setScreenshot((current) => (current + 1) % screenshotCount)
                }
              >
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </section>
      )}
      <nav className="case-nav" aria-label="Related projects">
        <Link to={'/projects/' + previous.slug}>
          <small>Previous project</small>
          <span>
            <ArrowLeft size={19} /> {previous.name}
          </span>
        </Link>
        <Link to={'/projects/' + next.slug}>
          <small>Next project</small>
          <span>
            {next.name} <ArrowUpRight size={19} />
          </span>
        </Link>
      </nav>
    </div>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  return index < 0 ? (
    <NotFound />
  ) : (
    <CaseStudy key={slug} project={projects[index]} index={index} />
  );
}
