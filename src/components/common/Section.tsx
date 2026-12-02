import type { ReactNode } from 'react';
export function Section({
  id,
  label,
  title,
  children,
  className = '',
}: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={'section shell ' + className}
      id={id}
      aria-labelledby={id + '-title'}
    >
      <div className="section-heading reveal">
        <span className="eyebrow">
          <i />
          {label}
        </span>
        <h2 id={id + '-title'}>{title}</h2>
      </div>
      {children}
    </section>
  );
}
