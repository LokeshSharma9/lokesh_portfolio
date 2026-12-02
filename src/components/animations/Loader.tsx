import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export default function Loader() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('portfolio-loaded')) return;
    } catch {
      return;
    }
    const portrait = document.querySelector<HTMLImageElement>('.portrait img');
    const compact = matchMedia('(max-width: 600px)').matches;
    const ready =
      portrait?.complete && (compact || document.fonts.status === 'loaded');
    if (ready || reduced) {
      try {
        sessionStorage.setItem('portfolio-loaded', '1');
      } catch {
        /* storage is optional */
      }
      return;
    }

    let live = true;
    setShow(true);
    const finish = () => {
      if (!live) return;
      try {
        sessionStorage.setItem('portfolio-loaded', '1');
      } catch {
        /* storage is optional */
      }
      setShow(false);
    };
    const timeout = window.setTimeout(finish, 450);
    void Promise.allSettled([
      portrait?.decode(),
      compact ? undefined : document.fonts.ready,
    ]).then(finish);
    return () => {
      live = false;
      clearTimeout(timeout);
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {show && !reduced && (
        <motion.div
          aria-hidden="true"
          className="loader"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.32 }}
        >
          <svg width="82" height="82" viewBox="0 0 64 64">
            <motion.path
              d="M14 20v24h14m8-20c0-3 3-4 7-4s7 1.5 7 4c0 6-14 4-14 11 0 3 3 5 7.5 5 4.5 0 7.5-1.5 7.5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45 }}
            />
          </svg>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            Lokesh Sharma
          </motion.span>
          <div className="loader-track" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
