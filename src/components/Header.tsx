import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import {
  type BrandLogosConfig,
  type Lang,
  type PortfolioCopy,
  type Theme,
} from '../data/portfolioData';
import type { AppRoute, InternalPagesLanguageCopy } from '../data/internalPagesData';
import { BrandMark } from './BrandLogo';

interface HeaderProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  theme: Theme;
  onToggleTheme: () => void;
  navCopy: PortfolioCopy['nav'];
  routeNavCopy: InternalPagesLanguageCopy['nav'];
  currentRoute: AppRoute;
  brandLogos: BrandLogosConfig;
  onNavigateRoute: (route: AppRoute, anchorId?: string) => void;
}

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'ca', label: 'CA' },
];

export function Header({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  navCopy,
  routeNavCopy,
  currentRoute,
  brandLogos,
  onNavigateRoute,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [casesOpen, setCasesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCasesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCasesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const go = (route: AppRoute, anchorId?: string) => {
    setCasesOpen(false);
    setMobileMenuOpen(false);
    onNavigateRoute(route, anchorId);
  };

  const isCaseRoute = currentRoute === '/caso-docpath' || currentRoute === '/caso-zrsoc';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-glass)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: '1px solid var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
          className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          aria-label="Erick Navarrete"
        >
          <BrandMark brandLogos={brandLogos} theme={theme} size="header" />
        </a>

        {/* Zone 2: Inicio (/) · Proyectos / Casos (/caso-docpath, /caso-zrsoc) · Trayectoria (/trayectoria) · Contacto */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
          style={{ color: 'var(--text-secondary)' }}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              go('/');
            }}
            className="editorial-link whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-primary)]"
            style={{ color: currentRoute === '/' ? 'var(--text-primary)' : undefined }}
          >
            {routeNavCopy.home}
          </a>

          <a
            href="/webs"
            onClick={(e) => {
              e.preventDefault();
              go('/webs');
            }}
            className="editorial-link whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-primary)]"
            style={{ color: currentRoute === '/webs' ? 'var(--accent-secondary)' : undefined }}
          >
            {routeNavCopy.webs}
          </a>

          {/* Proyectos / Casos Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setCasesOpen((v) => !v)}
              aria-expanded={casesOpen}
              className="editorial-link inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-primary)] cursor-pointer"
              style={{ color: isCaseRoute ? 'var(--accent-secondary)' : undefined }}
            >
              <span>{routeNavCopy.projectsCases}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  casesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {casesOpen && (
              <div
                className="depth-card-lg absolute left-0 top-full mt-3 w-64 rounded-2xl p-2 z-50"
                role="menu"
              >
                <a
                  href="/#proyectos"
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    go('/', 'proyectos');
                  }}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors hover:bg-[var(--surface-elevated)]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>{routeNavCopy.allProjectsAnchor}</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href="/caso-docpath"
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    go('/caso-docpath');
                  }}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors hover:bg-[var(--surface-elevated)]"
                  style={{
                    color:
                      currentRoute === '/caso-docpath'
                        ? 'var(--accent-secondary)'
                        : 'var(--text-primary)',
                  }}
                >
                  <span>{routeNavCopy.docpathCase}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href="/caso-zrsoc"
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    go('/caso-zrsoc');
                  }}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors hover:bg-[var(--surface-elevated)]"
                  style={{
                    color:
                      currentRoute === '/caso-zrsoc'
                        ? 'var(--accent-secondary)'
                        : 'var(--text-primary)',
                  }}
                >
                  <span>{routeNavCopy.zrsocCase}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <a
            href="/trayectoria"
            onClick={(e) => {
              e.preventDefault();
              go('/trayectoria');
            }}
            className="editorial-link whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-primary)]"
            style={{
              color: currentRoute === '/trayectoria' ? 'var(--accent-secondary)' : undefined,
            }}
          >
            {routeNavCopy.trajectory}
          </a>

          <a
            href="/contacto"
            onClick={(e) => {
              e.preventDefault();
              go('/contacto');
            }}
            className="editorial-link whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-primary)]"
            style={{
              color: currentRoute === '/contacto' ? 'var(--accent-secondary)' : undefined,
            }}
          >
            {routeNavCopy.contact}
          </a>
        </nav>

        {/* Zone 3: Language Switcher + Theme Switch + CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Idioma / Language"
            className="flex items-center rounded-lg p-0.5 text-xs font-mono-tech"
            style={{
              backgroundColor: 'var(--surface)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.22)',
            }}
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onToggleLang(item.code)}
                  aria-pressed={active}
                  className="whitespace-nowrap shrink-0 rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? navCopy.themeLight : navCopy.themeDark}
            title={theme === 'dark' ? navCopy.themeLight : navCopy.themeDark}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors cursor-pointer hover:opacity-85"
            style={{
              backgroundColor: 'var(--surface)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.22)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => go('/contacto')}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-200 cursor-pointer"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            {routeNavCopy.ctaProposal}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? navCopy.closeMenu : navCopy.openMenu}
            aria-expanded={mobileMenuOpen}
            className="flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--surface)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.22)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden px-4 pb-5 pt-3 shadow-lg"
          style={{
            backgroundColor: 'var(--bg-surface-solid)',
            borderBottom: '1px solid var(--border-hairline)',
          }}
        >
          <nav className="flex flex-col gap-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                go('/');
              }}
              className="rounded-lg px-3 py-2.5 text-sm font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              {routeNavCopy.home}
            </a>
            <a
              href="/webs"
              onClick={(e) => {
                e.preventDefault();
                go('/webs');
              }}
              className="rounded-lg px-3 py-2.5 text-sm font-medium"
              style={{
                color:
                  currentRoute === '/webs' ? 'var(--accent-secondary)' : 'var(--text-primary)',
              }}
            >
              {routeNavCopy.webs}
            </a>
            <a
              href="/#proyectos"
              onClick={(e) => {
                e.preventDefault();
                go('/', 'proyectos');
              }}
              className="rounded-lg px-3 py-2.5 text-sm font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              {routeNavCopy.projectsCases}
            </a>
            <a
              href="/caso-docpath"
              onClick={(e) => {
                e.preventDefault();
                go('/caso-docpath');
              }}
              className="rounded-lg pl-6 pr-3 py-2 text-xs font-mono-tech"
              style={{ color: 'var(--accent-secondary)' }}
            >
              → {routeNavCopy.docpathCase}
            </a>
            <a
              href="/caso-zrsoc"
              onClick={(e) => {
                e.preventDefault();
                go('/caso-zrsoc');
              }}
              className="rounded-lg pl-6 pr-3 py-2 text-xs font-mono-tech"
              style={{ color: 'var(--accent-secondary)' }}
            >
              → {routeNavCopy.zrsocCase}
            </a>
            <a
              href="/trayectoria"
              onClick={(e) => {
                e.preventDefault();
                go('/trayectoria');
              }}
              className="rounded-lg px-3 py-2.5 text-sm font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              {routeNavCopy.trajectory}
            </a>
            <a
              href="/contacto"
              onClick={(e) => {
                e.preventDefault();
                go('/contacto');
              }}
              className="rounded-lg px-3 py-2.5 text-sm font-medium"
              style={{
                color:
                  currentRoute === '/contacto'
                    ? 'var(--accent-secondary)'
                    : 'var(--text-primary)',
              }}
            >
              {routeNavCopy.contact}
            </a>
            <button
              type="button"
              onClick={() => go('/contacto')}
              className="mt-2 w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-center cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              {routeNavCopy.ctaProposal}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
