import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { CodeXml, Gauge, UsersRound, Zap } from 'lucide-react';
import { achievements } from '../../data/profile';
const icons = [CodeXml, Gauge, UsersRound, Zap];
function formatValue(value: number, progress: number, prefix?: string) {
  const decimals = Number.isInteger(value)
    ? 0
    : (String(value).split('.')[1]?.length ?? 1);
  const current = Math.max(prefix ? 5 : 0, value * progress);
  return decimals === 0
    ? String(Math.round(current))
    : current.toFixed(decimals);
}

export default function Achievements() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    if (!visible || reduced) return;
    let frame = 0;
    const start = performance.now();
    function draw(now: number) {
      const fraction = Math.min((now - start) / 850, 1);
      setProgress(1 - (1 - fraction) ** 3);
      if (fraction < 1) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduced]);
  return (
    <section
      id="achievements"
      className="achievements shell"
      ref={ref}
      aria-label="Professional achievements"
    >
      {achievements.map(({ value, prefix, suffix, label, context }, i) => {
        const Icon = icons[i];
        return (
          <article key={label}>
            <Icon size={19} />
            <strong>
              <span className="sr-only">
                {prefix}
                {value}
                {suffix}
              </span>
              <span aria-hidden="true">
                {prefix}
                {formatValue(value, progress, prefix)}
                {suffix}
              </span>
            </strong>
            <h2>{label}</h2>
            <p>{context}</p>
          </article>
        );
      })}
    </section>
  );
}
