import { useState } from 'react';
import {
  Atom,
  Cloud,
  Code2,
  Database,
  LayoutGrid,
  Network,
  Plug,
  Server,
  Wrench,
} from 'lucide-react';
import { Section } from '../../components/common/Section';
import { skills, technologyDetails } from '../../data/skills';

const icons = [
  Code2,
  Server,
  LayoutGrid,
  Database,
  Cloud,
  Wrench,
  Plug,
];

function TechnologyCard({
  title,
  tools,
  detail,
}: (typeof skills)[number]) {
  const [expanded, setExpanded] = useState(false);
  const [technology, setTechnology] = useState('');
  const Icon = icons[skills.findIndex((skill) => skill.title === title)];

  return (
    <details
      className="panel skill-card"
      onToggle={(event) => setExpanded(event.currentTarget.open)}
    >
      <summary>
        <Icon size={23} />
        <h3>{title}</h3>
      </summary>
      {expanded && (
        <>
          <div className="skill-chips">
            {tools.split('|').map((tool, i) => (
              <button
                key={tool}
                type="button"
                aria-pressed={technology === tool}
                onClick={() => setTechnology(technology === tool ? '' : tool)}
              >
                {i === 0 ? <Atom size={12} /> : <Network size={12} />} {tool}
              </button>
            ))}
          </div>
          <p aria-live="polite">{technologyDetails[technology] ?? detail}</p>
        </>
      )}
    </details>
  );
}

export default function Skills() {
  const [category, setCategory] = useState<number | null>(null);
  const visible = category === null ? skills : [skills[category]];
  return (
    <Section
      id="expertise"
      label="Technical skills"
      title="The Engineering Toolkit."
    >
      <div className="filters" aria-label="Filter technologies">
        <button
          onClick={() => setCategory(null)}
          aria-pressed={category === null}
        >
          All technologies
        </button>
        {skills.map(({ title }, i) => (
          <button
            key={title}
            onClick={() => setCategory(i)}
            aria-pressed={category === i}
          >
            {title}
          </button>
        ))}
      </div>
      <div className={category === null ? 'skill-grid' : 'skill-grid filtered'}>
        {visible.map((skill) => (
          <TechnologyCard key={skill.title} {...skill} />
        ))}
      </div>
    </Section>
  );
}
