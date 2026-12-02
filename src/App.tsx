import { useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { MotionConfig, motion } from 'motion/react';
import Home from './pages/Home';
import LoadError from './components/common/LoadError';
import NotFound from './pages/NotFound';
import { Header, Footer } from './components/layout/Layout';
import ProjectDetails from './pages/ProjectDetails';
export default function App() {
  const { pathname } = useLocation();
  const firstPath = useRef(pathname);
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main" tabIndex={-1}>
        <LoadError key={pathname} message="This page could not load.">
          <motion.div
            key={pathname}
            initial={pathname === firstPath.current ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.24 }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </LoadError>
      </main>
      <Footer />
    </MotionConfig>
  );
}
