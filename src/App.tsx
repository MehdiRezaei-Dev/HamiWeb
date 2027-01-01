// App — routes and the page shell. Providers wrap it in main.tsx.
// Pages cross-fade into one another; the backdrop (terrain, the pointer
// light) and the chrome (nav, footer, status bar) stay.

import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { NavToolbar } from "./components/NavToolbar";
import { Footer } from "./components/Footer";
import { ProgressRail } from "./components/ProgressRail";
import { ThemeStudio } from "./components/ThemeStudio";
import { GlobalSounds } from "./components/GlobalSounds";
import { TerrainBackdrop } from "./components/TerrainBackdrop";
import { PointerLight } from "./components/PointerLight";
import { ScrollProgress } from "./components/ScrollProgress";
import { Diagnostics } from "./components/Diagnostics";
import { Home } from "./pages/Home";
import { ServicesIndex } from "./pages/ServicesIndex";
import { ServiceDetail } from "./pages/ServiceDetail";
import { Projects } from "./pages/Projects";
import { BlogIndex } from "./pages/BlogIndex";
import { BlogPost } from "./pages/BlogPost";
import { Privacy } from "./pages/Privacy";
import { NotFound } from "./pages/NotFound";
import { useI18n } from "./i18n/I18nProvider";
import { nav } from "./content/shared";
import { installErrorCapture, startPerfMonitor } from "./perf/perf";

const EASE = [0.22, 1, 0.36, 1] as const;

/** A new page starts at the top; a hash (#contact) scrolls to its section. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}

function Shell() {
  const [studioOpen, setStudioOpen] = useState(false);
  const { loc } = useI18n();
  const { pathname } = useLocation();

  // Everything below needs the error log and the frame counter from the first frame.
  useEffect(() => {
    installErrorCapture();
    startPerfMonitor();
  }, []);

  // Opening from the menu: wait for that press to finish, so the sheet's
  // own "a press outside closes me" cannot see the same tap.
  const openStudio = () => window.setTimeout(() => setStudioOpen(true), 0);

  return (
    <>
      <a className="skip-link" href="#main">
        {loc(nav.skip)}
      </a>
      <TerrainBackdrop />
      <PointerLight />
      <ScrollProgress />
      <NavToolbar onOpenStudio={openStudio} />
      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            className="page"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.26, ease: EASE }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<ServicesIndex />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      {pathname === "/" && <ProgressRail />}
      <ThemeStudio open={studioOpen} onOpenChange={setStudioOpen} />
      <GlobalSounds />
      <Diagnostics />
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Shell />
    </BrowserRouter>
  );
}
