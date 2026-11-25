import { useCallback, useEffect, useRef, useState } from 'react';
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
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export const BRAND_LOGOS: BrandLogosConfig = {
  mainLogoLightUrl: '',
  mainLogoDarkUrl: '',
};

function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/caso-docpath' ||
    clean === '/caso-zrsoc' ||
    clean === '/trayectoria' ||
    clean === '/contacto'
  ) {
    return clean;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : '/'
  );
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
      route === '/caso-docpath'
        ? internalCopy.docpath.seo
        : route === '/caso-zrsoc'
          ? internalCopy.zrsoc.seo
          : route === '/trayectoria'
            ? internalCopy.trajectoryPage.seo
            : route === '/contacto'
              ? internalCopy.contactPage.seo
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

  // Browser back/forward button listener
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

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

  const handleNavigateRoute = useCallback(
    (nextRoute: AppRoute, anchorId?: string) => {
      const targetUrl = anchorId && nextRoute === '/' ? `/#${anchorId}` : nextRoute;
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }

      const routeChanged = nextRoute !== route;
      setRoute(nextRoute);

      if (anchorId && nextRoute === '/') {
        window.setTimeout(
          () => {
            ScrollTrigger.refresh();
            scrollToElementId(anchorId);
          },
          routeChanged ? 90 : 10
        );
        return;
      }

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }

      window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 80);
    },
    [route, reducedMotion, scrollToElementId]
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

  return (
    <div className="relative min-h-screen">
      {/* Subtle Fixed Cinematic Film Grain Overlay */}
      <div className="film-grain-overlay" aria-hidden="true" />

      {/* Cabecera / Menú */}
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

      <main>
        {route === '/' && (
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
            <QuickContactSection copy={copy.contact} />
          </>
        )}

        {route === '/caso-docpath' && (
          <CaseStudyPage
            key="docpath"
            data={internalCopy.docpath}
            reducedMotion={reducedMotion}
            onNavigateRoute={handleNavigateRoute}
          />
        )}

        {route === '/caso-zrsoc' && (
          <CaseStudyPage
            key="zrsoc"
            data={internalCopy.zrsoc}
            reducedMotion={reducedMotion}
            onNavigateRoute={handleNavigateRoute}
          />
        )}

        {route === '/trayectoria' && (
          <TrajectoryPage
            key="trayectoria"
            data={internalCopy.trajectoryPage}
            reducedMotion={reducedMotion}
            onNavigateRoute={handleNavigateRoute}
          />
        )}

        {route === '/contacto' && (
          <ContactPage
            key="contacto"
            pageCopy={internalCopy.contactPage}
            formCopy={copy.contact}
            reducedMotion={reducedMotion}
            onNavigateRoute={handleNavigateRoute}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        brandLogos={BRAND_LOGOS}
        theme={theme}
        footerCopy={copy.footer}
        onNavigateTop={() => handleNavigateRoute('/', 'top')}
      />
    </div>
  );
}
