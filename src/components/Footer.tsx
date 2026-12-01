import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { type BrandLogosConfig, type PortfolioCopy, type Theme } from '../data/portfolioData';
import type { InternalPagesLanguageCopy } from '../data/internalPagesData';
import { BrandMark } from './BrandLogo';

interface FooterProps {
  brandLogos: BrandLogosConfig;
  theme: Theme;
  footerCopy: PortfolioCopy['footer'];
  legalLinks: InternalPagesLanguageCopy['footerLegal'];
  onNavigateTop: () => void;
}

export function Footer({
  brandLogos,
  theme,
  footerCopy,
  legalLinks,
  onNavigateTop,
}: FooterProps) {
  return (
    <footer
      className="py-10 sm:py-12"
      style={{ borderTop: '1px solid var(--border-hairline)' }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row sm:items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigateTop();
            }}
            className="w-fit transition-transform duration-200 hover:-translate-y-0.5"
            aria-label="Erick Navarrete"
          >
            <BrandMark brandLogos={brandLogos} theme={theme} size="footer" />
          </a>
          <div className="flex flex-col gap-1.5">
            <p className="font-mono-tech text-xs" style={{ color: 'var(--text-secondary)' }}>
              {footerCopy.line}
            </p>
            <nav
              aria-label="Legal"
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[11px]"
              style={{ color: 'var(--text-muted)' }}
            >
              <Link
                to="/aviso-legal"
                className="transition-colors hover:text-[var(--accent-secondary)] underline underline-offset-2"
              >
                {legalLinks.legalNotice}
              </Link>
              <span aria-hidden="true">·</span>
              <Link
                to="/politica-privacidad"
                className="transition-colors hover:text-[var(--accent-secondary)] underline underline-offset-2"
              >
                {legalLinks.privacyPolicy}
              </Link>
            </nav>
          </div>
        </div>

        <button
          type="button"
          onClick={onNavigateTop}
          className="depth-subsurface inline-flex w-fit items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
          style={{ color: 'var(--text-primary)' }}
        >
          <span>{footerCopy.backToTop}</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
