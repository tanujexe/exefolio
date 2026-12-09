import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { PageLoader } from './components/ui/PageLoader';
import { HomePage } from './pages/HomePage';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { AmbientLighting } from './components/ui/AmbientLighting';
import { ClickGlowEffect } from './components/ui/ClickGlowEffect';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const AdminPage = lazy(() => import('./pages/AdminPage'));
const ResumeModal = lazy(() =>
  import('./components/ui/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);
const RecruiterDrawer = lazy(() =>
  import('./components/ui/RecruiterDrawer').then((m) => ({ default: m.RecruiterDrawer }))
);
const CommandPalette = lazy(() =>
  import('./components/ui/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const TechnicalNoteModal = lazy(() =>
  import('./components/ui/TechnicalNoteModal').then((m) => ({ default: m.TechnicalNoteModal }))
);

function ScrollToTop({ lenisRef }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, lenisRef]);

  return null;
}

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeNote, setActiveNote] = useState(null);
  const lenisRef = useRef(null);

  const hasOpenOverlay =
    resumeOpen || recruiterOpen || commandOpen || Boolean(activeNote);

  useEffect(() => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isLowEnd =
      Boolean(conn?.saveData) ||
      (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4) ||
      (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4);

    if (isLowEnd) {
      document.documentElement.classList.add('low-end');
    }

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    // Keep native 120Hz hardware momentum scroll on touch devices and avoid scroll loops on low-end CPUs.
    if (prefersReducedMotion || isCoarsePointer || isLowEnd) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;
    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (hasOpenOverlay) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [hasOpenOverlay]);

  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop lenisRef={lenisRef} />
          <AppContent
            resumeOpen={resumeOpen}
            setResumeOpen={setResumeOpen}
            recruiterOpen={recruiterOpen}
            setRecruiterOpen={setRecruiterOpen}
            commandOpen={commandOpen}
            setCommandOpen={setCommandOpen}
            activeNote={activeNote}
            setActiveNote={setActiveNote}
          />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

function AppContent({
  resumeOpen,
  setResumeOpen,
  recruiterOpen,
  setRecruiterOpen,
  commandOpen,
  setCommandOpen,
  activeNote,
  setActiveNote,
}) {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/uina');

  if (isAdminRoute) {
    return (
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/uina" element={<AdminPage />} />
          <Route path="/uina/*" element={<AdminPage />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <>
      {/* Ambient atmospheric lighting & cursor spotlight */}
      <AmbientLighting />

      {/* Crazy interactive click glow-up burst effect */}
      <ClickGlowEffect />

      {/* Sarthak Sharma scroll progress bar */}
      <ScrollProgressBar />

      <div className="relative z-10 min-h-screen bg-transparent text-stone-900 dark:text-zinc-100 selection:bg-[#1C1917] selection:text-[#FAF7F2] dark:selection:bg-white dark:selection:text-black flex flex-col justify-between transition-colors duration-300">
        {/* Navigation Bar */}
        <Navbar
          onOpenCommand={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          onOpenRecruiter={() => setRecruiterOpen(true)}
        />

        {/* Main Routes Container (Responsive from 320px phones to large desktop monitors) */}
        <div className="mx-auto w-full max-w-3xl lg:max-w-4xl px-4 sm:px-6 lg:px-8 flex flex-col pt-4 grow">
          <main className="grow">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <HomePage
                      onOpenResume={() => setResumeOpen(true)}
                      onOpenRecruiter={() => setRecruiterOpen(true)}
                      onOpenCommand={() => setCommandOpen(true)}
                      onOpenNote={(note) => setActiveNote(note)}
                    />
                  }
                />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/project" element={<ProjectsPage />} />
                <Route
                  path="/blog"
                  element={<BlogPage onOpenNote={(note) => setActiveNote(note)} />}
                />
                <Route path="/blog/:slug" element={<BlogPostPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                <Route path="/loader" element={<PageLoader />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>

          {/* Footer */}
          <Footer />
        </div>

        {/* Global Modals & Drawers (mounted lazily only when needed) */}
        <Suspense fallback={null}>
          {resumeOpen && (
            <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
          )}

          {recruiterOpen && (
            <RecruiterDrawer
              isOpen={recruiterOpen}
              onClose={() => setRecruiterOpen(false)}
              onOpenResume={() => {
                setRecruiterOpen(false);
                setResumeOpen(true);
              }}
            />
          )}

          {commandOpen && (
            <CommandPalette
              isOpen={commandOpen}
              onClose={() => setCommandOpen(false)}
              onOpenResume={() => setResumeOpen(true)}
              onToggleRecruiter={() => setRecruiterOpen(true)}
            />
          )}

          {activeNote && (
            <TechnicalNoteModal
              note={activeNote}
              onClose={() => setActiveNote(null)}
            />
          )}
        </Suspense>
      </div>
    </>
  );
}

export default App;
