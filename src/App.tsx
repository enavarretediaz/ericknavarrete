import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PORTFOLIO_DATA,
  type BrandLogosConfig,
  type Lang,
  type Theme,
} from './data/portfolioData';
import {
  HOME_SEO,
  INTERNAL_PAGES_DATA,
  type AppRoute,
} from './data/internalPagesData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { TrajectorySection } from './components/TrajectorySection';
import { LocalFocusSection } from './components/LocalFocusSection';
import { QuickContactSection } from './components/QuickContactSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { TrajectoryPage } from './components/TrajectoryPage';
import { ContactPage } from './components/ContactPage';
import { WebsLanding } from './pages/WebsLanding';
import { LegalNoticePage } from './pages/LegalNoticePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { DeckPage } from './pages/DeckPage';
import { TuWebRapidoPage } from './pages/TuWebRapidoPage';
import { Footer } from './components/Footer';
import { useSiteScrollFocus } from './utils/useScrollFocusThread';

gsap.registerPlugin(ScrollTrigger);

export const BRAND_LOGOS: BrandLogosConfig = {
  mainLogoLightUrl: '',
  mainLogoDarkUrl: '',
};

function parseRoute(pathname: string): AppRoute {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const clean = decoded.replace(/\/+$/, '').toLowerCase() || '/';
  if (clean === '/tuwebrapido') {
    return '/tuwebrapido';
  }
  if (
    clean === '/webs' ||
    clean === '/caso-docpath' ||
    clean === '/caso-zrsoc' ||
    clean === '/trayectoria' ||
    clean === '/contacto' ||
    clean === '/deck' ||
    clean === '/aviso-legal' ||
    clean === '/politica-privacidad'
  ) {
    return clean;
  }
  return '/';
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const route = parseRoute(location.pathname);
  const isDeckRoute = route === '/deck';
  const isPromoRoute = route === '/tuwebrapido';

  const [lang, setLang] = useState<Lang>('es');
  const [theme, setTheme] = useState<Theme>('dark');
  const [reducedMotion, setReducedMotion] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const copy = PORTFOLIO_DATA[lang];
  const internalCopy = INTERNAL_PAGES_DATA[lang];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Sync <title> and <meta name="description"> dynamically per route and language
  useEffect(() => {
    const seo =
      route === '/deck'
        ? {
            title: 'Deck & Portfolio 2026 | Erick Navarrete — Diseñador de Marca, Web & UI/UX',
            description:
              'Presentación interactiva de Erick Navarrete: proceso, +10 años de experiencia, casos de estudio (DocPath, ZRSOC, Sergio Noguerón, Bluni) y contacto.',
          }
        : route === '/tuwebrapido'
          ? {
              title: 'Tu Web Rápido · Convocatoria Local La Safor | Erick Navarrete',
              description:
                'Diseño la web de tu negocio local en Oliva, Piles, Gandía, Bellreguard, Miramar, Daimús o Pego a costo casi cero. 5 plazas disponibles.',
            }
          : route === '/webs'
            ? internalCopy.websPage.seo
            : route === '/caso-docpath'
              ? internalCopy.docpath.seo
              : route === '/caso-zrsoc'
                ? internalCopy.zrsoc.seo
                : route === '/trayectoria'
                  ? internalCopy.trajectoryPage.seo
                  : route === '/contacto'
                    ? internalCopy.contactPage.seo
                    : route === '/aviso-legal'
                      ? internalCopy.legalNoticePage.seo
                      : route === '/politica-privacidad'
                        ? internalCopy.privacyPolicyPage.seo
                        : HOME_SEO[lang];

    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', seo.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', seo.description);
    }
  }, [route, lang, internalCopy]);

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useSiteScrollFocus(`${route}:${lang}`, reducedMotion, isDeckRoute || isPromoRoute);

  const scrollToElementId = useCallback(
    (id: string) => {
      if (id === 'top') {
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(0, { duration: 0.9 });
        } else {
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }

      const target = document.getElementById(id);
      if (!target) return;
      const offset = -64;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset, duration: 1.0 });
      } else {
        const y = target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: y, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  // Scroll to top or anchor smoothly on route changes (including Footer <Link> clicks)
  useEffect(() => {
    if (location.hash) {
      const anchorId = location.hash.replace(/^#/, '');
      const timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        scrollToElementId(anchorId);
      }, 90);
      return () => window.clearTimeout(timer);
    }

    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash, reducedMotion, scrollToElementId]);

  const handleNavigateRoute = useCallback(
    (nextRoute: AppRoute, anchorId?: string) => {
      const targetUrl = anchorId && nextRoute === '/' ? `/#${anchorId}` : nextRoute;
      if (location.pathname + location.hash !== targetUrl) {
        navigate(targetUrl);
        return;
      }
      if (anchorId && nextRoute === '/') {
        ScrollTrigger.refresh();
        scrollToElementId(anchorId);
      } else {
        scrollToElementId('top');
      }
    },
    [location.pathname, location.hash, navigate, scrollToElementId]
  );

  const handleScrollToPosition = useCallback(
    (y: number) => {
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(y, { duration: 0.9 });
      } else {
        window.scrollTo({ top: y, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const homeElement = (
    <>
      {/* Sección 1: Hero con Mockup 3D */}
      <HeroSection
        copy={copy.hero}
        brandLogos={BRAND_LOGOS}
        theme={theme}
        reducedMotion={reducedMotion}
        onRequestProposal={() => scrollToElementId('contacto')}
        onViewProjects={() => scrollToElementId('proyectos')}
      />

      {/* Sección 2: Proyectos / Casos (Pinned GSAP Slides + Links a /caso-docpath y /caso-zrsoc) */}
      <ProjectsSection
        copy={copy.projects}
        caseLabels={{
          docpath: internalCopy.homeLinks.viewCaseDocpath,
          zrsoc: internalCopy.homeLinks.viewCaseZrsoc,
        }}
        reducedMotion={reducedMotion}
        onScrollToPosition={handleScrollToPosition}
        onOpenCase={(caseRoute) => handleNavigateRoute(caseRoute)}
      />

      {/* Sección 3: Servicios */}
      <ServicesSection
        copy={copy.services}
        theme={theme}
        reducedMotion={reducedMotion}
        onRequestProposal={() => scrollToElementId('contacto')}
      />

      {/* Sección 4: Trayectoria (con acceso a /trayectoria) */}
      <TrajectorySection
        copy={copy.trajectory}
        fullTrajectoryLabel={internalCopy.homeLinks.viewFullTrajectory}
        reducedMotion={reducedMotion}
        onOpenFullTrajectory={() => handleNavigateRoute('/trayectoria')}
      />

      {/* Sección 5: Zona y Enfoque Local */}
      <LocalFocusSection
        copy={copy.zone}
        onRequestWebQuote={() => scrollToElementId('contacto')}
        onViewProjects={() => scrollToElementId('proyectos')}
      />

      {/* Sección 6: Contacto Rápido */}
      <QuickContactSection lang={lang} copy={copy.contact} />
    </>
  );

  return (
    <div className="relative min-h-screen">
      {/* Subtle Fixed Cinematic Film Grain Overlay */}
      {!isDeckRoute && !isPromoRoute && <div className="film-grain-overlay" aria-hidden="true" />}

      {/* Cabecera / Menú */}
      {!isDeckRoute && !isPromoRoute && (
        <Header
          lang={lang}
          onToggleLang={setLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          navCopy={copy.nav}
          routeNavCopy={internalCopy.nav}
          currentRoute={route}
          brandLogos={BRAND_LOGOS}
          onNavigateRoute={handleNavigateRoute}
        />
      )}

      <main>
        <Routes>
          <Route path="/" element={homeElement} />
          <Route
            path="/webs"
            element={
              <WebsLanding
                key={`webs-${lang}`}
                lang={lang}
                theme={theme}
                data={internalCopy.websPage}
                formCopy={copy.contact}
                reducedMotion={reducedMotion}
                onNavigateRoute={handleNavigateRoute}
              />
            }
          />
          <Route
            path="/caso-docpath"
            element={
              <CaseStudyPage
                key="docpath"
                lang={lang}
                theme={theme}
                data={internalCopy.docpath}
                reducedMotion={reducedMotion}
                onNavigateRoute={handleNavigateRoute}
              />
            }
          />
          <Route
            path="/caso-zrsoc"
            element={
              <CaseStudyPage
                key="zrsoc"
                lang={lang}
                theme={theme}
                data={internalCopy.zrsoc}
                reducedMotion={reducedMotion}
                onNavigateRoute={handleNavigateRoute}
              />
            }
          />
          <Route
            path="/trayectoria"
            element={
              <TrajectoryPage
                key="trayectoria"
                lang={lang}
                theme={theme}
                data={internalCopy.trajectoryPage}
                reducedMotion={reducedMotion}
                onNavigateRoute={handleNavigateRoute}
              />
            }
          />
          <Route
            path="/contacto"
            element={
              <ContactPage
                key="contacto"
                lang={lang}
                theme={theme}
                pageCopy={internalCopy.contactPage}
                formCopy={copy.contact}
                reducedMotion={reducedMotion}
                onNavigateRoute={handleNavigateRoute}
              />
            }
          />
          <Route
            path="/deck"
            element={
              <DeckPage
                reducedMotion={reducedMotion}
                onNavigateRoute={handleNavigateRoute}
              />
            }
          />
          <Route
            path="/tuwebrapido"
            element={
              <TuWebRapidoPage
                brandLogos={BRAND_LOGOS}
                reducedMotion={reducedMotion}
                onNavigateRoute={handleNavigateRoute}
              />
            }
          />
          <Route path="/disenotuweb" element={<Navigate to="/tuwebrapido" replace />} />
          <Route path="/diseñotuweb" element={<Navigate to="/tuwebrapido" replace />} />
          <Route
            path="/aviso-legal"
            element={<LegalNoticePage data={internalCopy.legalNoticePage} />}
          />
          <Route
            path="/politica-privacidad"
            element={<PrivacyPolicyPage data={internalCopy.privacyPolicyPage} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer */}
      {!isDeckRoute && (
        <Footer
          lang={lang}
          brandLogos={BRAND_LOGOS}
          theme={theme}
          currentRoute={route}
          reducedMotion={reducedMotion}
          footerCopy={copy.footer}
          routeNavCopy={internalCopy.nav}
          legalLinks={internalCopy.footerLegal}
          onNavigateRoute={handleNavigateRoute}
          onScrollTop={() => scrollToElementId('top')}
        />
      )}
    </div>
  );
}
