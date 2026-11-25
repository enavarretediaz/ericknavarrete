import { ArrowUp } from 'lucide-react';
import { type BrandLogosConfig, type PortfolioCopy, type Theme } from '../data/portfolioData';
import { BrandMark } from './BrandLogo';

interface FooterProps {
  brandLogos: BrandLogosConfig;
  theme: Theme;
  footerCopy: PortfolioCopy['footer'];
  onNavigateTop: () => void;
}

export function Footer({ brandLogos, theme, footerCopy, onNavigateTop }: FooterProps) {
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
          <p className="font-mono-tech text-xs" style={{ color: 'var(--text-secondary)' }}>
            {footerCopy.line}
          </p>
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
