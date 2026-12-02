import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Section } from '../../components/common/Section';
import { profile } from '../../data/profile';

export default function Contact() {
  return (
    <Section
      id="contact"
      label="Contact"
      title="Let’s Build Something Reliable."
    >
      <div className="contact-info">
        <p>
          Get in touch about Node.js &amp; NestJS backend engineering, full-stack
          web development or your next platform.
        </p>
        <a href={'mailto:' + profile.email}>
          <Mail size={20} />
          <span>
            Email<strong>{profile.email}</strong>
          </span>
          <ArrowUpRight size={16} />
        </a>
        {profile.linkedin && (
          <a href={profile.linkedin}>
            <Linkedin size={20} />
            <span>
              LinkedIn<strong>{profile.name}</strong>
            </span>
            <ArrowUpRight size={16} />
          </a>
        )}
        {profile.phone && (
          <a href={'tel:' + profile.phone}>
            <Phone size={20} />
            <span>
              Phone<strong>{profile.phone}</strong>
            </span>
            <ArrowUpRight size={16} />
          </a>
        )}
        <div>
          <MapPin size={20} />
          <span>
            Based in<strong>{profile.location}</strong>
          </span>
        </div>
      </div>
    </Section>
  );
}
