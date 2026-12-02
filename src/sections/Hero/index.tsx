import { useEffect, useState } from 'react';
import type { PointerEvent } from 'react';
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUpRight,
  Atom,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Server,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { profile } from '../../data/profile';

export function moveLight(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType !== 'mouse' ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return;
  const { left, top, width, height } =
    event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    '--pointer-x',
    ((event.clientX - left) / width - 0.5) * 2 + '',
  );
  event.currentTarget.style.setProperty(
    '--pointer-y',
    ((event.clientY - top) / height - 0.5) * 2 + '',
  );
}

export default function Hero() {
  const [title, setTitle] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(
      () => setTitle((i) => (i + 1) % profile.titles.length),
      3800,
    );
    return () => clearInterval(timer);
  }, [reduced]);
  return (
    <section id="home" className="hero shell" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow">
          <i /> HELLO, I'M
        </p>
        <h1 id="hero-title">
          <span className="hero-name">
            {profile.name}
            <span>.</span>
          </span>
        </h1>
        <div className="role">
          <span className="sr-only">{profile.role}</span>
          <span aria-hidden="true" className="role-prefix">
            &gt;_
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              aria-hidden="true"
              key={title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {profile.titles[title]}
            </motion.span>
          </AnimatePresence>
        </div>
        <h2>
          Building backend &amp; web systems
          <br className="desktop-break" /> that power real products.
        </h2>
        <p className="hero-description">{profile.description}</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">
            Explore my work <ArrowUpRight size={17} />
          </a>
          <a className="button secondary" href={profile.resume} download>
            <ArrowDownToLine size={17} /> Download resume
          </a>
        </div>
        <div className="hero-socials">
          {profile.linkedin && (
            <a href={profile.linkedin} aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
          )}
          {profile.email && (
            <a href={'mailto:' + profile.email} aria-label="Email">
              <Mail size={17} />
            </a>
          )}
          {profile.phone && (
            <a href={'tel:' + profile.phone} aria-label="Phone">
              <Phone size={17} />
            </a>
          )}
          <span>
            <MapPin size={15} />
            {profile.location}
          </span>
        </div>
      </div>
      <div className="hero-art" onPointerMove={moveLight}>
        <div className="art-grid" />
        <div className="orbit orbit-outer" />
        <div className="orbit orbit-inner" />
        <div className="orbit orbit-dashed" />
        <div className="orbit-center" />
        <div className="portrait">
          <img
            src="/portrait.png"
            alt="Lokesh Sharma wearing a black suit, white shirt, tie, and glasses"
            width="775"
            height="947"
            fetchPriority="high"
          />
        </div>
        <div className="tech-float tag-react" title="Node.js">
          <Server size={25} />
        </div>
        <div className="tech-float tag-ts" title="TypeScript">
          TS
        </div>
        <div className="tech-float tag-ios" title="NestJS">
          <Layers size={19} />
        </div>
        <div className="tech-float tag-android" title="React.js & Next.js">
          <Atom size={20} />
        </div>
        <span className="art-marker marker-top" aria-hidden="true">
          +
        </span>
        <span className="art-marker marker-bottom" aria-hidden="true">
          +
        </span>
      </div>
      <a className="scroll-hint" href="#achievements">
        <ArrowDown size={15} /> Scroll to explore
      </a>
    </section>
  );
}
