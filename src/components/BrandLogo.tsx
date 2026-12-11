import type { BrandLogosConfig, Theme } from '../data/portfolioData';

interface BrandMarkProps {
  brandLogos: BrandLogosConfig;
  theme: Theme;
  size?: 'header' | 'card' | 'footer';
}

const DARK_HEADER_LOGO_PATH = '/assets/aistudio/image_fb36bcd6.png';
const LIGHT_HEADER_LOGO_PATH = '/assets/aistudio/image_6e1a4766.png';
const FOOTER_LOGO_PATH = '/assets/aistudio/image_46cd4eef.png';

export function BrandMark({ brandLogos, theme, size = 'header' }: BrandMarkProps) {
  if (size === 'footer') {
    const customFooter = brandLogos.mainLogoDarkUrl.trim();
    return (
      <img
        src={customFooter || FOOTER_LOGO_PATH}
        alt="Erick Navarrete"
        referrerPolicy="no-referrer"
        className="h-16 sm:h-[72px] w-auto object-contain shrink-0"
      />
    );
  }

  const customLogo =
    theme === 'dark' ? brandLogos.mainLogoDarkUrl.trim() : brandLogos.mainLogoLightUrl.trim();

  const defaultLogo = theme === 'light' ? LIGHT_HEADER_LOGO_PATH : DARK_HEADER_LOGO_PATH;
  const imgSrc = customLogo || defaultLogo;

  return (
    <span className="inline-flex items-center shrink-0">
      <img
        src={imgSrc}
        alt="Erick Navarrete"
        referrerPolicy="no-referrer"
        className={
          size === 'header'
            ? 'h-6 sm:h-7 w-auto max-w-[155px] object-contain shrink-0'
            : 'h-5 sm:h-6 w-auto max-w-[135px] object-contain shrink-0'
        }
      />
    </span>
  );
}
