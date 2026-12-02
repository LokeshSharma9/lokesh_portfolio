import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { useLocation } from 'react-router';
import Hero from '../../sections/Hero';
import Achievements from '../../sections/Achievements';
import About from '../../sections/About';
import Skills from '../../sections/Skills';
import Experience from '../../sections/Experience';
import Projects from '../../sections/Projects';
import Architecture from '../../sections/Architecture';
import Loader from '../../components/animations/Loader';
import LoadError from '../../components/common/LoadError';
import { homeDescription, homeTitle, useSeo } from '../../utils/seo';

const Contact = lazy(() => import('../../sections/Contact'));

function ContactEntry() {
  const ref = useRef<HTMLDivElement>(null);
  const nearby = useInView(ref, { margin: '900px 0px', once: true });
  const { hash } = useLocation();
  const [requested, setRequested] = useState(false);
  useEffect(() => {
    if (hash === '#contact') setRequested(true);
  }, [hash]);
  const placeholder = (
    <div className="shell section contact-placeholder" id="contact">
      Contact
    </div>
  );
  return (
    <div ref={ref}>
      {nearby || requested ? (
        <LoadError message="The contact section could not load.">
          <Suspense fallback={placeholder}>
            <Contact />
          </Suspense>
        </LoadError>
      ) : (
        placeholder
      )}
    </div>
  );
}

export default function Home() {
  useSeo(homeTitle, homeDescription, '/');
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px 24px 0px' },
    );
    for (const element of document.querySelectorAll('.reveal'))
      observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Loader />
      <Hero />
      <Achievements />
      <Suspense>
        <About />
        <Skills />
        <Experience />
      </Suspense>
      <Suspense>
        <Projects />
        <Architecture />
      </Suspense>
      <Suspense>
        <ContactEntry />
      </Suspense>
    </>
  );
}
