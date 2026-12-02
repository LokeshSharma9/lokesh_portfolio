import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import {
  ArrowDownToLine,
  ArrowUp,
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Lenis from 'lenis';
import { navigation, profile } from '../../data/profile';

function syncThemeColor(theme: string) {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'light' ? '#f3f9f6' : '#070b0a');
}

export function Brand() {
  return (
    <>
      <img src="/mark.svg" alt="" width="36" height="36" />
      <span>
        Lokesh<span className="brand-dot">.</span>
      </span>
    </>
  );
}
export function Header() {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef(pathname);
  const lenis = useRef<Lenis | undefined>(undefined);
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  useEffect(() => {
    const current = document.documentElement.dataset.theme || 'dark';
    setTheme(current);
    syncThemeColor(current);
  }, []);
  useEffect(() => {
    const progressBar = CSS.supports('animation-timeline: scroll()')
      ? null
      : document.querySelector<HTMLElement>('.scroll-progress');
    let frame = 0;
    const handle = () => {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - innerHeight;
      progressBar?.style.setProperty(
        '--progress',
        maxScroll > 0 ? String(window.scrollY / maxScroll) : '0',
      );
      if (pathname !== '/') return;
      const sections = navigation
        .map(([id]) => document.getElementById(id))
        .filter(Boolean);
      const offset = innerHeight * 0.34;
      const visible = sections.filter(
        (section) => section!.getBoundingClientRect().top <= offset,
      );
      setActive(
        window.scrollY >= maxScroll - 4
          ? 'contact'
          : (visible.at(-1)?.id ?? 'home'),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(handle);
    };
    handle();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const menu = document.getElementById('mobile-nav');
    const toggle = document.querySelector<HTMLButtonElement>('.mobile-toggle');
    menu?.querySelector('a')?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle?.focus();
        return;
      }
      if (e.key !== 'Tab' || !menu || !toggle) return;
      const links = Array.from(menu.querySelectorAll('a'));
      const focusable = [toggle, ...links];
      const index = focusable.findIndex(
        (element) => element === document.activeElement,
      );
      if (
        index < 0 ||
        (e.shiftKey ? index === 0 : index === focusable.length - 1)
      ) {
        e.preventDefault();
        focusable[e.shiftKey ? focusable.length - 1 : 0]?.focus();
      }
    };
    const breakpoint = matchMedia('(min-width: 801px)');
    const resize = () => {
      if (breakpoint.matches) setOpen(false);
    };
    breakpoint.addEventListener('change', resize);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      breakpoint.removeEventListener('change', resize);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
  useEffect(() => {
    const query = matchMedia(
      '(prefers-reduced-motion: reduce), (pointer: coarse)',
    );
    const apply = () => {
      lenis.current?.destroy();
      lenis.current = query.matches
        ? undefined
        : new Lenis({ autoRaf: true, anchors: { offset: -90 } });
    };
    const restoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    apply();
    query.addEventListener('change', apply);
    return () => {
      query.removeEventListener('change', apply);
      lenis.current?.destroy();
      lenis.current = undefined;
      window.history.scrollRestoration = restoration;
    };
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const routeChanged = previousPath.current !== pathname;
      previousPath.current = pathname;
      const target = !routeChanged && hash
        ? document.getElementById(hash.slice(1))
        : null;
      if (target) target.scrollIntoView();
      else if (lenis.current) lenis.current.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    syncThemeColor(next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      /* storage is optional */
    }
  }
  const nav = navigation.map(([id, label]) => (
    <Link
      key={id}
      to={'/#' + id}
      onClick={() => setOpen(false)}
      aria-current={pathname === '/' && active === id ? 'location' : undefined}
    >
      {label}
      {pathname === '/' && active === id && (
        <motion.span
          className="nav-active"
          layoutId={open ? 'mobile-current' : 'nav-current'}
        />
      )}
    </Link>
  ));
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="header shell">
        <Link
          to="/#home"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label="Lokesh Sharma home"
        >
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main">
          {nav}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button"
            aria-label={
              theme === 'dark'
                ? 'Switch to light theme'
                : 'Switch to dark theme'
            }
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a
            className="button nav-cv"
            href={profile.resume}
            download
            aria-label="Download CV"
          >
            <ArrowDownToLine size={15} /> <span>CV</span>
          </a>
          <button
            className="icon-button mobile-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {nav}
            <a href={profile.resume} download>
              Download CV <ArrowDownToLine size={18} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div>
          <Link to="/#home" className="brand">
            <Brand />
          </Link>
          <p>
            {profile.name} · {profile.role}
          </p>
        </div>
        <div className="footer-links">
          <Link to="/#projects">Projects</Link>
          <a href={profile.resume} download>
            Resume
          </a>
          {profile.linkedin && (
            <a href={profile.linkedin}>
              LinkedIn <ArrowUpRight size={14} />
            </a>
          )}
          {profile.email && (
            <a href={'mailto:' + profile.email}>
              Email <ArrowUpRight size={14} />
            </a>
          )}
        </div>
        <button
          className="icon-button"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'instant'
                : 'smooth',
            })
          }
        >
          <ArrowUp size={18} />
        </button>
        <small>© {new Date().getFullYear()} Lokesh Sharma</small>
      </div>
    </footer>
  );
}
