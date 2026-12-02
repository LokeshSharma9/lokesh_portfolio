import { useEffect, useRef } from 'react';
import { BriefcaseBusiness } from 'lucide-react';
import { useInView } from 'motion/react';
import { Section } from '../../components/common/Section';
import { experience } from '../../data/experience';
export default function Experience() {
  const timeline = useRef<HTMLDivElement>(null);
  const nearby = useInView(timeline, { once: true, margin: '800px 0px' });
  useEffect(() => {
    if (!nearby || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    let active = true;
    let cleanup: () => void = () => {};
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ default: gsap }, { ScrollTrigger }]) => {
        if (!active) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        media.add(
          '(prefers-reduced-motion: no-preference)',
          () => {
            gsap.fromTo(
              '.timeline-progress',
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: timeline.current,
                  start: 'top 80%',
                  end: 'bottom 65%',
                  scrub: true,
                },
              },
            );
            gsap.utils
              .toArray<HTMLElement>('.timeline-card', timeline.current)
              .forEach((card) =>
                gsap.from(card, {
                  y: 22,
                  opacity: 0.45,
                  duration: 0.55,
                  scrollTrigger: {
                    trigger: card,
                    start: 'top 88%',
                    once: true,
                  },
                }),
              );
          },
          timeline,
        );
        cleanup = () => media.revert();
      })
      .catch(() => {
        /* The complete timeline remains visible. */
      });
    return () => {
      active = false;
      cleanup();
    };
  }, [nearby]);
  return (
    <Section
      id="experience"
      label="Career timeline"
      title="Professional Experience."
    >
      <div className="timeline" ref={timeline}>
        <div aria-hidden="true" className="timeline-progress" />
        {experience.map(({ role, company, location, period, summary, duties }, i) => (
          <article className="panel timeline-card" key={role}>
            <span className="timeline-node">
              <BriefcaseBusiness size={17} />
            </span>
            <p className="mono accent">{period}</p>
            <h3>{role}</h3>
            <p className="company">
              {company} · {location}
            </p>
            <p>{summary}</p>
            <details open={i === 0}>
              <summary>Responsibilities</summary>
              <ul>
                {duties.map((duty) => (
                  <li key={duty}>{duty}</li>
                ))}
              </ul>
            </details>
          </article>
        ))}
      </div>
    </Section>
  );
}
