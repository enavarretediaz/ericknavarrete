import type { BrandLogosConfig, Theme } from '../data/portfolioData';

interface BrandMarkProps {
  brandLogos: BrandLogosConfig;
  theme: Theme;
  size?: 'header' | 'card' | 'footer';
}

const HEADER_LOGO_PATH = '/assets/aistudio/image_fb36bcd6.png';
const FOOTER_LOGO_PATH = '/assets/aistudio/image_6128ecda.png';

export function BrandMark({ brandLogos, theme, size = 'header' }: BrandMarkProps) {
  if (size === 'footer') {
    const customFooter = brandLogos.mainLogoDarkUrl.trim();
    return (
      <img
        src={customFooter || FOOTER_LOGO_PATH}
        alt="Erick Navarrete"
        className="h-11 sm:h-12 w-auto object-contain shrink-0"
      />
    );
  }

  const customLogo =
    theme === 'dark' ? brandLogos.mainLogoDarkUrl.trim() : brandLogos.mainLogoLightUrl.trim();

  const imgSrc = customLogo || HEADER_LOGO_PATH;

  return (
    <span
      className="inline-flex items-center shrink-0 rounded-lg transition-colors duration-200"
      style={
        theme === 'light'
          ? {
              backgroundColor: '#212121',
              padding: size === 'header' ? '5px 10px' : '4px 9px',
            }
          : undefined
      }
    >
      <img
        src={imgSrc}
        alt="Erick Navarrete"
        className={
          size === 'header'
            ? 'h-6 sm:h-7 w-auto max-w-[155px] object-contain shrink-0'
            : 'h-5 sm:h-6 w-auto max-w-[135px] object-contain shrink-0'
        }
      />
    </span>
  );
}
