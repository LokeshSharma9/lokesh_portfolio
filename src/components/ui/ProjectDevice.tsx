import type { CSSProperties } from 'react';
import { Globe, Layers, Smartphone, Terminal } from 'lucide-react';
import type { projects } from '../../data/projects';

export type Project = (typeof projects)[number];

export function ProjectDevice({
  project,
  screenshotIndex = 0,
}: {
  project: Project;
  screenshotIndex?: number;
}) {
  const screenshot = project.screenshots[screenshotIndex];
  const PlatformIcon =
    project.platform === 'App'
      ? Smartphone
      : project.platform === 'Web'
        ? Globe
        : Layers;

  return (
    <div
      className="project-visual"
      style={{ '--project-color': project.color } as CSSProperties}
    >
      <div className="device-orbit" aria-hidden="true" />
      {screenshot ? (
        <img
          className="project-screenshot"
          src={screenshot.src}
          alt={`${project.name} — ${screenshot.label}`}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="project-mockup" aria-hidden="true">
          <div className="mockup-head">
            <span className="mockup-platform mono">
              <PlatformIcon size={13} />
              {project.platform}
            </span>
            <span className="mockup-status mono">
              <i /> {new URL(project.url).hostname}
            </span>
          </div>
          <div className="mockup-title">{project.name}</div>
          <div className="mockup-routes mono">
            {project.endpoints.map((endpoint) => (
              <div key={endpoint}>
                <Terminal size={12} />
                <span>{endpoint}</span>
              </div>
            ))}
          </div>
          <div className="mockup-tags mono">
            {project.features.slice(0, 3).map((feature) => (
              <span key={feature}>{feature}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Badges({ items }: { items: string[] }) {
  return (
    <ul className="badges">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
