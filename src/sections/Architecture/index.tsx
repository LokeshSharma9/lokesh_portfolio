import { useState } from 'react';
import {
  Bell,
  Cloud,
  Container,
  CreditCard,
  Database,
  LayoutDashboard,
  LockKeyhole,
  Monitor,
  Network,
  Server,
  Webhook,
} from 'lucide-react';
import { Section } from '../../components/common/Section';

const nodes = [
  {
    name: 'NestJS / Node.js API',
    Icon: Server,
    detail:
      'Modular TypeScript backend core coordinating controllers, business services, validation pipes and RESTful endpoints.',
  },
  {
    name: 'React / Next.js UI',
    Icon: Monitor,
    detail:
      'Frontend web applications built with React.js and Next.js consuming typed backend APIs.',
  },
  {
    name: 'RESTful Controllers',
    Icon: Network,
    detail:
      'Structured HTTP endpoints tested and documented with Postman for web and mobile clients.',
  },
  {
    name: 'Auth & RBAC',
    Icon: LockKeyhole,
    detail:
      'Authentication and role-based authorization protecting student, user, business and admin workflows.',
  },
  {
    name: 'Database Layer',
    Icon: Database,
    detail:
      'MongoDB schemas, aggregations and data workflows alongside MySQL and PostgreSQL relational data.',
  },
  {
    name: 'Payment Gateways',
    Icon: CreditCard,
    detail:
      'Secure payment processing, booking verification, transaction ledgers and refund workflows.',
  },
  {
    name: 'Third-Party APIs',
    Icon: Webhook,
    detail:
      'External supplier and platform integrations for travel inventory, bookings and domain services.',
  },
  {
    name: 'Push Notifications',
    Icon: Bell,
    detail:
      'Event-triggered user notifications for bookings, orders, consultations and status updates.',
  },
  {
    name: 'AWS S3 Storage',
    Icon: Cloud,
    detail:
      'Scalable cloud object storage for platform media, documents and uploaded assets.',
  },
  {
    name: 'Admin Panels',
    Icon: LayoutDashboard,
    detail:
      'Operational dashboards to manage users, bookings, transactions and application data.',
  },
  {
    name: 'Docker & PM2',
    Icon: Container,
    detail:
      'Containerized environments and PM2 process supervision supporting AWS server deployments.',
  },
];

export default function Architecture() {
  const [selected, setSelected] = useState(0);
  const { detail, name } = nodes[selected];
  return (
    <Section
      id="architecture"
      label="System architecture"
      title="Inside a Backend & Web System."
    >
      <p className="section-intro">
        An illustrative full-stack architecture. Select a component to explore
        how backend services, databases and integrations fit together.
      </p>
      <div className="panel architecture">
        <div className="architecture-root">
          <button aria-pressed={selected === 0} onClick={() => setSelected(0)}>
            <Server size={18} />
            {nodes[0].name}
          </button>
        </div>
        <svg
          className="connections"
          aria-hidden="true"
          viewBox="0 0 600 60"
          preserveAspectRatio="none"
        >
          <path
            d="M300 0v26M60 60V26h480v34M180 26v34M300 26v34M420 26v34"
            fill="none"
          />
          <circle r="3">
            <animateMotion
              path="M300 0v26h240v34"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="3">
            <animateMotion
              path="M300 0v26H60v34"
              dur="3.5s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
        <div className="architecture-nodes">
          {nodes.slice(1).map(({ name, Icon }, i) => (
            <button
              key={name}
              onClick={() => setSelected(i + 1)}
              aria-pressed={selected === i + 1}
            >
              <Icon size={17} />
              {name}
            </button>
          ))}
        </div>
        <div className="architecture-detail" aria-live="polite">
          <h3>{name}</h3>
          <p>{detail}</p>
        </div>
      </div>
    </Section>
  );
}
