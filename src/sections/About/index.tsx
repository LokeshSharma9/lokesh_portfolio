import { CloudCog, CodeXml, Database, Layers } from 'lucide-react';
import { Section } from '../../components/common/Section';

const items = [
  {
    Icon: CodeXml,
    title: 'Backend & REST APIs',
    detail:
      'Build production backend services and RESTful APIs using TypeScript, Node.js, NestJS and Laravel.',
  },
  {
    Icon: Layers,
    title: 'Full stack web & admin',
    detail:
      'Develop React.js and Next.js frontend features alongside admin panels for users, bookings and transactions.',
  },
  {
    Icon: Database,
    title: 'Databases & auth',
    detail:
      'Design MongoDB schemas, manage MySQL and PostgreSQL queries, and implement authentication with role-based authorization.',
  },
  {
    Icon: CloudCog,
    title: 'Integrations & DevOps',
    detail:
      'Integrate payment gateways, third-party APIs, push notifications, AWS S3 storage, Docker and PM2.',
  },
];

export default function About() {
  return (
    <Section id="about" label="About me" title="Engineering Reliable Systems.">
      <div className="about-layout">
        <div className="about-copy">
          <p>
            I’m a Backend &amp; Full Stack Developer at Delaine Technologies Pvt.
            Ltd. with 2.5+ years of professional experience building web
            applications, RESTful APIs and database-driven systems.
          </p>
          <p>
            My experience spans travel, healthcare, EdTech, business and
            spiritual platforms—combining Node.js, NestJS, TypeScript, React.js
            and Next.js with payment integrations, AWS S3 and production
            deployment support.
          </p>
        </div>
        <div className="bento">
          {items.map(({ Icon, title, detail }) => (
            <article className="panel reveal" key={title}>
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
