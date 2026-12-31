// App — routes and the page shell. Providers wrap it in main.tsx.

import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { NavToolbar } from "./components/NavToolbar";
import { Footer } from "./components/Footer";
import { ProgressRail } from "./components/ProgressRail";
import { ThemeStudio } from "./components/ThemeStudio";
import { GlobalSounds } from "./components/GlobalSounds";
import { TerrainBackdrop } from "./components/TerrainBackdrop";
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

  return (
    <>
      <a className="skip-link" href="#main">
        {loc(nav.skip)}
      </a>
      <TerrainBackdrop />
      <NavToolbar onOpenStudio={() => setStudioOpen(true)} />
      <main id="main">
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
      </main>
      <Footer />
      {pathname === "/" && <ProgressRail />}
      <ThemeStudio open={studioOpen} onOpenChange={setStudioOpen} />
      <GlobalSounds />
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
