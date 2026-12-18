import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BatteryFull,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  Cookie,
  Eye,
  FileText,
  Globe,
  Layers,
  Loader2,
  Lock,
  Mail,
  MessageCircle,
  Monitor,
  MousePointerClick,
  Navigation,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Wifi,
  X,
} from 'lucide-react';
import { CONTACT_INFO, type Lang, type PortfolioCopy, type Theme } from '../data/portfolioData';
import type { AppRoute, WebsPageCopy } from '../data/internalPagesData';
import { submitWeb3Form } from '../utils/submitWeb3Form';
import { FirstLayerRgpd, PrivacyCheckbox } from '../components/PrivacyNoticeBox';
import { InternalHeroBackdrop } from '../components/InternalHeroBackdrop';

gsap.registerPlugin(ScrollTrigger);

interface WebsLandingProps {
  lang: Lang;
  theme: Theme;
  data: WebsPageCopy;
  formCopy: PortfolioCopy['contact'];
  reducedMotion: boolean;
  onNavigateRoute: (route: AppRoute, anchorId?: string) => void;
}

const MICRO_UI_COPY: Record<
  Lang,
  {
    liveNameLabel: string;
    liveNamePlaceholder: string;
    floatingPhoneBadge: string;
    floatingPhoneAction: string;
    costVisual1Left: string;
    costVisual1Mid: string;
    costVisual1Right: string;
    costVisual1Timer: string;
    costVisual2Bad: string;
    costVisual2Good: string;
    costVisual3Flow: [string, string, string];
    inspectorViewBtn: string;
    inspectorSpecsBtn: string;
    specsH1Tag: string;
    specsGridTag: string;
    specsCtaTag: string;
    tapHint: string;
    phoneNavBrandPrefix: string;
    phoneNavBrandSuffix: string;
    phoneEyebrow: string;
    phoneHeadlineLine1: string;
    phoneHeadlineAccent: string;
    phoneHeadlineLine3: string;
    phoneSubcopy: string;
    phonePrimaryCta: string;
    phoneSecondaryCta: string;
    phoneShowcaseTag: string;
    phoneShowcaseTitle: string;
    phoneTrustChips: [string, string, string];
    phoneMenuItems: [string, string, string];
  }
> = {
  es: {
    liveNameLabel: 'Pruébalo con tu marca:',
    liveNamePlaceholder: 'Tu negocio…',
    floatingPhoneBadge: 'MÓVIL 100 %',
    floatingPhoneAction: 'WhatsApp 1 clic',
    costVisual1Left: 'Web 1 · Clara ✓',
    costVisual1Mid: 'Tu web · Antigua ✕',
    costVisual1Right: 'Web 3 · Rápida ✓',
    costVisual1Timer: '3,0 s decisión del cliente',
    costVisual2Bad: 'Zoom obligado · Menú cortado',
    costVisual2Good: 'Lectura limpia · Botón visible',
    costVisual3Flow: ['Visita', 'Mensaje claro', 'Presupuesto / Cita'],
    inspectorViewBtn: 'Vista final',
    inspectorSpecsBtn: 'Guías UI / Figma',
    specsH1Tag: 'H1 · Encode Sans Bold',
    specsGridTag: 'Grid 12 col · Responsive',
    specsCtaTag: 'CTA · Contraste AA/AAA',
    tapHint: 'Tamaño móvil real · Pulsa los botones o pasos para probar el flujo',
    phoneNavBrandPrefix: 'TU',
    phoneNavBrandSuffix: 'NEGOCIO',
    phoneEyebrow: 'SERVICIO PROFESIONAL · ESPAÑA',
    phoneHeadlineLine1: 'TU WEB,',
    phoneHeadlineAccent: 'A PUNTO',
    phoneHeadlineLine3: 'CUANDO TE BUSCAN.',
    phoneSubcopy:
      'Diseño limpio, carga rápida y botón de contacto directo antes de elegir competencia.',
    phonePrimaryCta: 'PIDE PRESUPUESTO',
    phoneSecondaryCta: 'Ver servicios',
    phoneShowcaseTag: 'MÓVIL EN MARCHA',
    phoneShowcaseTitle: 'Reserva y WhatsApp en 1 toque',
    phoneTrustChips: ['PRECIO CERRADO', 'MÓVIL RÁPIDA', 'ESPAÑA'],
    phoneMenuItems: ['Qué ofrecemos', 'Opiniones reales', 'Pedir presupuesto'],
  },
  en: {
    liveNameLabel: 'Preview with your name:',
    liveNamePlaceholder: 'Your business…',
    floatingPhoneBadge: '100% MOBILE',
    floatingPhoneAction: '1-tap WhatsApp',
    costVisual1Left: 'Site 1 · Clear ✓',
    costVisual1Mid: 'Your site · Dated ✕',
    costVisual1Right: 'Site 3 · Fast ✓',
    costVisual1Timer: '3.0s client decision window',
    costVisual2Bad: 'Forced pinch-zoom · Clipped menu',
    costVisual2Good: 'Clean layout · Visible CTA',
    costVisual3Flow: ['Visit', 'Clear offer', 'Booked inquiry'],
    inspectorViewBtn: 'Final preview',
    inspectorSpecsBtn: 'UI / Figma specs',
    specsH1Tag: 'H1 · Encode Sans Bold',
    specsGridTag: '12-col Grid · Responsive',
    specsCtaTag: 'CTA · High Contrast',
    tapHint: 'Fixed smartphone scale · Tap buttons or steps to test the flow',
    phoneNavBrandPrefix: 'YOUR',
    phoneNavBrandSuffix: 'BRAND',
    phoneEyebrow: 'PROFESSIONAL SERVICE · SPAIN',
    phoneHeadlineLine1: 'YOUR SITE,',
    phoneHeadlineAccent: 'READY',
    phoneHeadlineLine3: 'WHEN CLIENTS SEARCH.',
    phoneSubcopy: 'Clean UI, fast mobile loading and instant contact before they leave.',
    phonePrimaryCta: 'REQUEST QUOTE',
    phoneSecondaryCta: 'View services',
    phoneShowcaseTag: 'MOBILE FIRST',
    phoneShowcaseTitle: 'Booking & WhatsApp in 1 tap',
    phoneTrustChips: ['FIXED QUOTE', 'FAST MOBILE', 'SPAIN'],
    phoneMenuItems: ['Services', 'Client reviews', 'Request quote'],
  },
  ca: {
    liveNameLabel: 'Prova-ho amb la teua marca:',
    liveNamePlaceholder: 'El teu negoci…',
    floatingPhoneBadge: 'MÒBIL 100 %',
    floatingPhoneAction: 'WhatsApp 1 clic',
    costVisual1Left: 'Web 1 · Clara ✓',
    costVisual1Mid: 'La teua · Antiga ✕',
    costVisual1Right: 'Web 3 · Ràpida ✓',
    costVisual1Timer: '3,0 s decisió del client',
    costVisual2Bad: 'Zoom obligat · Menú tallat',
    costVisual2Good: 'Lectura neta · Botó visible',
    costVisual3Flow: ['Visita', 'Missatge clar', 'Pressupost / Cita'],
    inspectorViewBtn: 'Vista final',
    inspectorSpecsBtn: 'Guies UI / Figma',
    specsH1Tag: 'H1 · Encode Sans Bold',
    specsGridTag: 'Grid 12 col · Responsive',
    specsCtaTag: 'CTA · Contrast AA/AAA',
    tapHint: 'Mida mòbil real · Prem els botons o passos per provar el flux',
    phoneNavBrandPrefix: 'EL TEU',
    phoneNavBrandSuffix: 'NEGOCI',
    phoneEyebrow: 'SERVEI PROFESSIONAL · ESPANYA',
    phoneHeadlineLine1: 'LA TEUA WEB,',
    phoneHeadlineAccent: 'A PUNT',
    phoneHeadlineLine3: 'QUAN ET BUSQUEN.',
    phoneSubcopy:
      'Disseny net, càrrega ràpida i botó de contacte directe abans de triar competència.',
    phonePrimaryCta: 'DEMANA PRESSUPOST',
    phoneSecondaryCta: 'Veure serveis',
    phoneShowcaseTag: 'MÒBIL EN MARXA',
    phoneShowcaseTitle: 'Reserva i WhatsApp en 1 toc',
    phoneTrustChips: ['PREU TANCAT', 'MÒBIL RÀPIDA', 'ESPANYA'],
    phoneMenuItems: ['Què oferim', 'Ressenyes reals', 'Demanar pressupost'],
  },
};

const HERO_BADGE_COPY: Record<
  Lang,
  {
    h1Lead: string;
    h1Accent: string;
  }
> = {
  es: {
    h1Lead: 'Si tu web está mal hecha, ',
    h1Accent: 'se van a tu competencia.',
  },
  en: {
    h1Lead: 'If your website is poorly built, ',
    h1Accent: 'they leave for your competitor.',
  },
  ca: {
    h1Lead: 'Si la teua web està mal feta, ',
    h1Accent: 'se’n van a la teua competència.',
  },
};

const HERO_BROWSER_LOOP: Array<{
  view: 'redesigned' | 'legacy';
  device: 'desktop' | 'mobile';
  duration: number;
}> = [
  { view: 'redesigned', device: 'desktop', duration: 3200 },
  { view: 'redesigned', device: 'mobile', duration: 2900 },
  { view: 'legacy', device: 'desktop', duration: 2900 },
  { view: 'legacy', device: 'mobile', duration: 2700 },
];

const PROCESS_LOOP_STEPS: Array<{
  step: number;
  layer: number;
  guides: boolean;
  duration: number;
}> = [
  { step: 0, layer: 0, guides: false, duration: 2200 },
  { step: 0, layer: 1, guides: false, duration: 2100 },
  { step: 0, layer: 2, guides: false, duration: 2100 },
  { step: 0, layer: 2, guides: true, duration: 2300 },
  { step: 1, layer: 0, guides: true, duration: 2200 },
  { step: 1, layer: 1, guides: false, duration: 2100 },
  { step: 1, layer: 2, guides: false, duration: 2100 },
  { step: 2, layer: 0, guides: false, duration: 2200 },
  { step: 2, layer: 1, guides: false, duration: 2100 },
  { step: 2, layer: 2, guides: false, duration: 2300 },
];

const MOBILE_JOURNEY_LOOP: Array<{
  journey: 'good' | 'bad';
  step: 0 | 1 | 2;
  duration: number;
}> = [
  { journey: 'good', step: 0, duration: 2600 },
  { journey: 'good', step: 1, duration: 3200 },
  { journey: 'good', step: 2, duration: 2800 },
  { journey: 'bad', step: 0, duration: 2500 },
  { journey: 'bad', step: 1, duration: 2800 },
  { journey: 'bad', step: 2, duration: 3000 },
];

export function WebsLanding({
  lang,
  theme,
  data,
  formCopy,
  reducedMotion,
  onNavigateRoute,
}: WebsLandingProps) {
  const heroBadge = HERO_BADGE_COPY[lang];
  const pageRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef<HTMLDivElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const browserBodyRef = useRef<HTMLDivElement | null>(null);
  const processMockupRef = useRef<HTMLDivElement | null>(null);
  const mobilePhoneShellRef = useRef<HTMLDivElement | null>(null);
  const mobileScreenRef = useRef<HTMLDivElement | null>(null);
  const costSectionRef = useRef<HTMLElement | null>(null);
  const costCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const formSectionRef = useRef<HTMLElement | null>(null);

  const lastHeroManualRef = useRef<number>(0);
  const lastProcessManualRef = useRef<number>(0);
  const lastMobileManualRef = useRef<number>(0);

  const uiCopy = MICRO_UI_COPY[lang];

  // Hero interactive browser state + live brand customizer
  const [browserView, setBrowserView] = useState<'legacy' | 'redesigned'>('redesigned');
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [customBrandName, setCustomBrandName] = useState('');
  const [heroBrowserPaused, setHeroBrowserPaused] = useState(false);

  // Section 01 parallax active card index
  const [activeCostIdx, setActiveCostIdx] = useState(0);

  // Section 02 interactive process mockup + Figma specs overlay toggle
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [showUiGuides, setShowUiGuides] = useState(false);
  const [processPaused, setProcessPaused] = useState(false);

  // Section 03 interactive fixed-size mobile mockup (starts at step 0 = full good -> bad journey loop)
  const [mobileJourney, setMobileJourney] = useState<'good' | 'bad'>('good');
  const [mobileStep, setMobileStep] = useState<0 | 1 | 2>(0);
  const [phoneMenuOpen, setPhoneMenuOpen] = useState(false);
  const [mobilePaused, setMobilePaused] = useState(false);

  // Section 04 Bento interactive micro-mockup states
  const [activeDemoIdx, setActiveDemoIdx] = useState(0);
  const [activeBentoMobileAction, setActiveBentoMobileAction] = useState<'call' | 'wa'>('wa');
  const [activeGoogleActionIdx, setActiveGoogleActionIdx] = useState(0);
  const [bentoDemoPaused, setBentoDemoPaused] = useState(false);
  const [bentoMobilePaused, setBentoMobilePaused] = useState(false);
  const [bentoGooglePaused, setBentoGooglePaused] = useState(false);

  // Section 05 FAQ accordion state
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Section 06 form state
  const [selectedType, setSelectedType] = useState(data.formTypes[0] ?? 'Landing Page');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [need, setNeed] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [botcheck, setBotcheck] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedType(data.formTypes[0] ?? 'Landing Page');
  }, [data.formTypes]);

  // Auto-loop 1: Hero Browser Mockup (Well-ordered Desktop/Mobile -> Legacy Desktop/Mobile)
  useEffect(() => {
    if (reducedMotion || heroBrowserPaused) return;
    const currentIdx = HERO_BROWSER_LOOP.findIndex(
      (item) => item.view === browserView && item.device === deviceMode
    );
    const activeCfg = HERO_BROWSER_LOOP[currentIdx >= 0 ? currentIdx : 0];
    const cooldownLeft = Math.max(0, 5000 - (Date.now() - lastHeroManualRef.current));
    const delay = Math.max(activeCfg.duration, cooldownLeft);

    const timer = window.setTimeout(() => {
      const next = HERO_BROWSER_LOOP[((currentIdx >= 0 ? currentIdx : 0) + 1) % HERO_BROWSER_LOOP.length];
      setBrowserView(next.view);
      setDeviceMode(next.device);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, heroBrowserPaused, browserView, deviceMode]);

  // Auto-loop 2: Section 02 Process Browser Mockup (Phases 01->03 + Interactive Layers + UI Guides)
  useEffect(() => {
    if (reducedMotion || processPaused) return;
    const stepCount = Math.max(1, data.processSteps.length);
    const currentIdx = PROCESS_LOOP_STEPS.findIndex(
      (item) =>
        item.step === activeProcessIdx &&
        item.layer === activeLayerIdx &&
        item.guides === showUiGuides
    );
    const fallbackIdx = PROCESS_LOOP_STEPS.findIndex((item) => item.step === activeProcessIdx);
    const resolvedIdx = currentIdx >= 0 ? currentIdx : fallbackIdx >= 0 ? fallbackIdx : 0;
    const activeCfg = PROCESS_LOOP_STEPS[resolvedIdx];
    const cooldownLeft = Math.max(0, 5000 - (Date.now() - lastProcessManualRef.current));
    const delay = Math.max(activeCfg.duration, cooldownLeft);

    const timer = window.setTimeout(() => {
      const next = PROCESS_LOOP_STEPS[(resolvedIdx + 1) % PROCESS_LOOP_STEPS.length];
      const nextStep = next.step % stepCount;
      const maxLayers = data.processSteps[nextStep]?.interactiveItems.length ?? 3;
      setActiveProcessIdx(nextStep);
      setActiveLayerIdx(next.layer % Math.max(1, maxLayers));
      setShowUiGuides(next.guides);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, processPaused, activeProcessIdx, activeLayerIdx, showUiGuides, data.processSteps]);

  // Auto-loop 3: Section 03 Smartphone Mockup (Full Good Web Journey 1-2-3 -> Full Bad Web Journey 1-2-3)
  useEffect(() => {
    if (reducedMotion || mobilePaused) return;
    const currentIdx = MOBILE_JOURNEY_LOOP.findIndex(
      (item) => item.journey === mobileJourney && item.step === mobileStep
    );
    const resolvedIdx = currentIdx >= 0 ? currentIdx : 0;
    const activeCfg = MOBILE_JOURNEY_LOOP[resolvedIdx];
    const cooldownLeft = Math.max(0, 5000 - (Date.now() - lastMobileManualRef.current));
    const delay = Math.max(activeCfg.duration, cooldownLeft);

    const timer = window.setTimeout(() => {
      const next = MOBILE_JOURNEY_LOOP[(resolvedIdx + 1) % MOBILE_JOURNEY_LOOP.length];
      setPhoneMenuOpen(false);
      setMobileJourney(next.journey);
      setMobileStep(next.step);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, mobilePaused, mobileJourney, mobileStep]);

  // Auto-loop 4: Section 04 Bento Micro-Mockups
  useEffect(() => {
    if (reducedMotion || bentoDemoPaused || data.bento.card1Pills.length < 2) return;
    const id = window.setInterval(() => {
      setActiveDemoIdx((prev) => (prev + 1) % data.bento.card1Pills.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [reducedMotion, bentoDemoPaused, data.bento.card1Pills.length]);

  useEffect(() => {
    if (reducedMotion || bentoMobilePaused) return;
    const id = window.setInterval(() => {
      setActiveBentoMobileAction((prev) => (prev === 'call' ? 'wa' : 'call'));
    }, 2400);
    return () => window.clearInterval(id);
  }, [reducedMotion, bentoMobilePaused]);

  useEffect(() => {
    if (reducedMotion || bentoGooglePaused || data.bento.card5Actions.length < 2) return;
    const id = window.setInterval(() => {
      setActiveGoogleActionIdx((prev) => (prev + 1) % data.bento.card5Actions.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [reducedMotion, bentoGooglePaused, data.bento.card5Actions.length]);

  // Master GSAP + ScrollTrigger choreography + tactile microanimations
  useEffect(() => {
    const root = pageRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      // 0. Scrubbed Reading Progress Bar under fixed header
      if (scrollProgressRef.current) {
        gsap.fromTo(
          scrollProgressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.25,
            },
          }
        );
      }

      // 1. Hero staggered entrance
      gsap.fromTo(
        '.webs-hero-stagger',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Continuous subtle float on hero satellite chips
      gsap.to('.webs-float-slow', {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.webs-float-reverse', {
        y: 7,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 2. Section 01: Parallax Storytelling Cards + Inner ScrollTrigger Microanimations
      costCardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;

        gsap.fromTo(
          cardEl,
          { opacity: 0.25, y: 32, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: cardEl,
              start: 'top 84%',
              once: true,
            },
          }
        );

        const parallaxLayers = cardEl.querySelectorAll('.webs-parallax-layer');
        parallaxLayers.forEach((layer, lIdx) => {
          const range = lIdx % 2 === 0 ? 18 : -14;
          gsap.fromTo(
            layer,
            { y: range },
            {
              y: -range,
              ease: 'none',
              scrollTrigger: {
                trigger: cardEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });

        ScrollTrigger.create({
          trigger: cardEl,
          start: 'top 54%',
          end: 'bottom 46%',
          onEnter: () => setActiveCostIdx(idx),
          onEnterBack: () => setActiveCostIdx(idx),
        });
      });

      // Card 01 decision timer bar ScrollTrigger animation
      gsap.fromTo(
        '.webs-timer-bar-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.webs-timer-bar-fill',
            start: 'top 86%',
            once: true,
          },
        }
      );

      // Card 03 conversion flow nodes staggered reveal
      gsap.fromTo(
        '.webs-flow-node',
        { opacity: 0, y: 10, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.14,
          ease: 'back.out(1.4)',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.webs-flow-container',
            start: 'top 86%',
            once: true,
          },
        }
      );

      // 3. Section 02: Interactive Process Section ScrollTrigger
      gsap.fromTo(
        '.webs-process-stagger',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.webs-process-section',
            start: 'top 82%',
            once: true,
          },
        }
      );

      // 4. Section 03: Mobile Search + Fixed Smartphone ScrollTrigger Reveal + Parallax
      gsap.fromTo(
        '.webs-mobile-stagger',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.webs-mobile-section',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.webs-metric-card',
        { opacity: 0, y: 18, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.11,
          ease: 'back.out(1.3)',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.webs-metrics-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );

      if (mobilePhoneShellRef.current) {
        gsap.fromTo(
          mobilePhoneShellRef.current,
          { y: 26 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: '.webs-mobile-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      }

      gsap.fromTo(
        '.webs-phone-hero-item',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.webs-mobile-section',
            start: 'top 76%',
            once: true,
          },
        }
      );

      // 5. Section 04: Bento Grid — staggered 1-by-1 reveal (stagger: 0.12)
      gsap.fromTo(
        '.webs-bento-header',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.58,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.webs-bento-section',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.webs-bento-card',
        { opacity: 0, y: 28, scale: 0.965 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.56,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.webs-bento-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );

      // 6. Section 05: FAQ Accordion ScrollTrigger
      gsap.fromTo(
        '.webs-faq-stagger',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.webs-faq-section',
            start: 'top 84%',
            once: true,
          },
        }
      );

      // 7. Section 06: Form ScrollTrigger
      gsap.fromTo(
        '.webs-form-stagger',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.webs-form-section',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Subtle 3D tilt on Hero Browser Stage (desktop pointer only)
  useEffect(() => {
    const el = heroStageRef.current;
    if (!el || reducedMotion) return;

    const rotateXTo = gsap.quickTo(el, 'rotationX', { duration: 0.45, ease: 'power3.out' });
    const rotateYTo = gsap.quickTo(el, 'rotationY', { duration: 0.45, ease: 'power3.out' });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rotateYTo(nx * 5);
      rotateXTo(-ny * 4);
    };

    const onPointerLeave = () => {
      rotateXTo(0);
      rotateYTo(0);
    };

    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerleave', onPointerLeave);
    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion]);

  // Micro-transition inside Hero browser mockup
  useEffect(() => {
    const el = browserBodyRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.35, y: 8, scale: 0.99 },
        { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: 'power2.out', clearProps: 'transform' }
      );
    }, el);

    return () => ctx.revert();
  }, [browserView, deviceMode, reducedMotion]);

  // Micro-transition inside Section 02 interactive web mockup
  useEffect(() => {
    const el = processMockupRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.4, y: 10 },
        { opacity: 1, y: 0, duration: 0.34, ease: 'power2.out', clearProps: 'transform' }
      );
      gsap.fromTo(
        '.webs-process-layer-chip',
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, el);

    return () => ctx.revert();
  }, [activeProcessIdx, showUiGuides, reducedMotion]);

  // Micro-transition inside Section 03 fixed-size smartphone screen
  useEffect(() => {
    const el = mobileScreenRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.38, y: 10 },
        { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform' }
      );

      if (mobileJourney === 'good' && mobileStep === 1) {
        gsap.fromTo(
          '.webs-phone-hero-item',
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform',
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [mobileJourney, mobileStep, reducedMotion]);

  const scrollToForm = () => {
    formSectionRef.current?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const scrollToCostCard = (idx: number) => {
    setActiveCostIdx(idx);
    costCardRefs.current[idx]?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !need.trim()) {
      setErrorMsg(data.formErrorRequired);
      return;
    }
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!validEmail) {
      setErrorMsg(data.formErrorEmail);
      return;
    }
    if (!privacyAccepted) {
      setErrorMsg(formCopy.step4.errorPrivacyRequired);
      return;
    }

    setSubmitting(true);
    try {
      await submitWeb3Form({
        subject: `[Landing /webs] ${selectedType} · ${name.trim()}`,
        name: name.trim(),
        email: email.trim(),
        projectType: selectedType,
        preferredChannel: 'Email',
        sourcePage: '/webs',
        message: [`Tipo de web: ${selectedType}`, `Proyecto / web actual: ${need.trim()}`].join('\n'),
        botcheck,
      });
      setSubmitted(true);
    } catch {
      setErrorMsg(formCopy.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const summarySubject = `Propuesta Web (${selectedType}) · ${name.trim() || 'Nueva consulta'}`;
  const summaryBody = [
    `Nombre: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Tipo de web: ${selectedType}`,
    `Proyecto / web actual: ${need.trim()}`,
  ].join('\n');

  const mailtoFormHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    summarySubject
  )}&body=${encodeURIComponent(summaryBody)}`;

  const whatsappFormHref = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hola Erick, quiero pedir propuesta para mi web.\n\n${summaryBody}`
  )}`;

  const directEmailHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    'Consulta diseño web para negocio'
  )}`;
  const directWhatsappHref = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Hola Erick, me gustaría revisar mi web o pedir una propuesta para mi negocio.'
  )}`;

  const isLegacy = browserView === 'legacy';
  const isMobilePreview = deviceMode === 'mobile';
  const { browserShowcase, mobileSearch } = data;
  const activeProcessStep = data.processSteps[activeProcessIdx] ?? data.processSteps[0];
  const activeLayerItem =
    activeProcessStep?.interactiveItems[activeLayerIdx] ?? activeProcessStep?.interactiveItems[0];

  const displayBrand = customBrandName.trim() || browserShowcase.redesigned.brand;
  const liveDomainSlug = customBrandName.trim()
    ? `${customBrandName
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '') || 'tunegocio'}.es`
    : browserShowcase.domain;

  const isDarkTheme = theme === 'dark';

  return (
    <article ref={pageRef} className="pb-24 sm:pb-28 relative">
      {/* ScrollTrigger Reading Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-[64px] left-0 right-0 h-[2px] z-40 pointer-events-none bg-transparent"
      >
        <div
          ref={scrollProgressRef}
          className="h-full origin-left"
          style={{
            transform: reducedMotion ? 'scaleX(1)' : 'scaleX(0)',
            background: 'linear-gradient(90deg, var(--accent), #FFEC66)',
          }}
        />
      </div>

      {/* HERO UNIFICADO DE SECCIÓN INTERNA (/webs) */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[78svh] flex flex-col justify-center">
        <InternalHeroBackdrop theme={theme} reducedMotion={reducedMotion} />

        <div
          data-scroll-focus="exit-only"
          className="relative z-10 mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-10"
        >
          {/* Barra superior de regreso unificada */}
          <div className="webs-hero-stagger mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigateRoute('/')}
              className={`group depth-subsurface inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                isDarkTheme ? 'border-white/10' : 'border-black/10'
              }`}
              style={{ color: 'var(--text-primary)' }}
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>{data.backHome}</span>
            </button>
          </div>

          <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Columna Izquierda (Jerarquía escalonada) */}
            <div className="lg:col-span-6">
              <p
                className="webs-hero-stagger inline-flex items-center gap-2 font-mono-tech text-xs font-medium tracking-[0.14em] mb-5"
                style={{ color: isDarkTheme ? '#FFEC66' : '#663785' }}
              >
                <span
                  className="inline-block h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: isDarkTheme ? '#FFEC66' : '#663785' }}
                  aria-hidden="true"
                />
                <span>{data.eyebrow}</span>
              </p>

              <h1
                className="webs-hero-stagger display-headline text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] font-extrabold mb-6 max-w-[16ch]"
                style={{ color: 'var(--text-primary)' }}
              >
                {heroBadge.h1Lead}
                <span style={{ color: isDarkTheme ? '#FFEC66' : '#663785' }}>
                  {heroBadge.h1Accent}
                </span>
              </h1>

              <p
                className="webs-hero-stagger text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {data.subtitle}
              </p>

              <div className="webs-hero-stagger flex flex-wrap items-center gap-3">
                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <MessageCircle
                    className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{data.heroWhatsappCta}</span>
                </a>

                <button
                  type="button"
                  onClick={scrollToForm}
                  className={`group depth-subsurface inline-flex items-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    isDarkTheme ? 'border-white/10' : 'border-black/10'
                  }`}
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>{data.heroFormCta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Columna Derecha: Marco elevado con profundidad + Navegador interactivo */}
            <div
              className="webs-hero-stagger lg:col-span-6 tilt-stage relative"
              onMouseEnter={() => setHeroBrowserPaused(true)}
              onMouseLeave={() => setHeroBrowserPaused(false)}
              onFocusCapture={() => setHeroBrowserPaused(true)}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setHeroBrowserPaused(false);
                }
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 rounded-[36px] blur-3xl"
                style={{
                  opacity: isDarkTheme ? 0.34 : 0.18,
                  background:
                    'radial-gradient(circle at 60% 40%, #8652A8 0%, #663785 45%, transparent 72%)',
                }}
              />

              <div ref={heroStageRef} className="tilt-card relative overflow-visible">
                {/* Satélite Flotante Superior Derecho */}
                <div
                  className="webs-float-slow hidden sm:flex items-center gap-2 rounded-xl px-3.5 py-2 shadow-xl absolute -top-4 -right-3 z-20"
                  style={{
                    backgroundColor: '#FFEC66',
                    color: '#212121',
                    boxShadow: '0 14px 30px -10px rgba(0, 0, 0, 0.55)',
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-mono-tech text-[10px] font-bold tracking-wide">
                    {uiCopy.floatingPhoneBadge}
                  </span>
                </div>

                {/* Marco elevado del navegador interactivo */}
                <div
                  className={`rounded-2xl overflow-hidden relative z-10 border ${
                    isDarkTheme ? 'border-white/10' : 'border-black/10'
                  }`}
                  style={{
                    backgroundColor: '#191722',
                    boxShadow: isDarkTheme
                      ? '0 36px 80px -18px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255,255,255,0.04)'
                      : '0 34px 74px -18px rgba(56, 31, 78, 0.28), 0 12px 28px -10px rgba(33, 33, 33, 0.12)',
                  }}
                >
                  {/* Barra Superior del Navegador */}
                  <div className="px-4 pt-3.5 pb-3 border-b border-white/10 bg-[#14121C] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                      </div>

                      <div className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-2.5 py-1 border border-white/10">
                        <Lock className="h-3 w-3 text-[#FFEC66] shrink-0" aria-hidden="true" />
                        <span className="font-mono-tech text-[11px] text-white/85 truncate max-w-[140px]">
                          {liveDomainSlug}
                        </span>
                      </div>
                    </div>

                    {/* Toggle Desktop / Móvil */}
                    <div
                      className="inline-flex items-center rounded-lg p-0.5 bg-white/[0.06] border border-white/10"
                      role="group"
                      aria-label="Modo de dispositivo"
                    >
                      <button
                        type="button"
                        aria-pressed={deviceMode === 'desktop'}
                        onClick={() => {
                          lastHeroManualRef.current = Date.now();
                          setDeviceMode('desktop');
                        }}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono-tech text-[10px] font-medium transition-all duration-150 cursor-pointer"
                        style={{
                          backgroundColor: deviceMode === 'desktop' ? '#8652A8' : 'transparent',
                          color: deviceMode === 'desktop' ? '#FFFFFF' : 'rgba(255,255,255,0.65)',
                        }}
                      >
                        <Monitor className="h-3 w-3" aria-hidden="true" />
                        <span>{browserShowcase.deviceDesktop}</span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={deviceMode === 'mobile'}
                        onClick={() => {
                          lastHeroManualRef.current = Date.now();
                          setDeviceMode('mobile');
                        }}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono-tech text-[10px] font-medium transition-all duration-150 cursor-pointer"
                        style={{
                          backgroundColor: deviceMode === 'mobile' ? '#8652A8' : 'transparent',
                          color: deviceMode === 'mobile' ? '#FFFFFF' : 'rgba(255,255,255,0.65)',
                        }}
                      >
                        <Smartphone className="h-3 w-3" aria-hidden="true" />
                        <span>{browserShowcase.deviceMobile}</span>
                      </button>
                    </div>
                  </div>

                  {/* Personalizador en Vivo del Nombre del Negocio + Tabs */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <div
                      className="grid grid-cols-2 gap-1.5 rounded-xl p-1 bg-white/[0.05] flex-1"
                      role="tablist"
                      aria-label="Comparativa dentro del navegador"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isLegacy}
                        onClick={() => {
                          lastHeroManualRef.current = Date.now();
                          setBrowserView('legacy');
                        }}
                        className="rounded-lg px-2.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1 active:scale-[0.98]"
                        style={{
                          backgroundColor: isLegacy ? 'rgba(255, 236, 102, 0.16)' : 'transparent',
                          color: isLegacy ? '#FFEC66' : 'rgba(255, 255, 255, 0.65)',
                          border: isLegacy
                            ? '1px solid rgba(255, 236, 102, 0.35)'
                            : '1px solid transparent',
                        }}
                      >
                        <span>{browserShowcase.tabLegacy}</span>
                      </button>

                      <button
                        type="button"
                        role="tab"
                        aria-selected={!isLegacy}
                        onClick={() => {
                          lastHeroManualRef.current = Date.now();
                          setBrowserView('redesigned');
                        }}
                        className="rounded-lg px-2.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1 active:scale-[0.98]"
                        style={{
                          backgroundColor: !isLegacy ? '#8652A8' : 'transparent',
                          color: !isLegacy ? '#FFFFFF' : 'rgba(255, 255, 255, 0.65)',
                          border: !isLegacy
                            ? '1px solid rgba(255, 255, 255, 0.18)'
                            : '1px solid transparent',
                        }}
                      >
                        <span>{browserShowcase.tabRedesigned}</span>
                      </button>
                    </div>

                    {!isLegacy && (
                      <div className="flex items-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/10 px-2.5 py-1.5 focus-within:border-[#FFEC66]/60 transition-colors">
                        <label
                          htmlFor="hero-live-brand"
                          className="font-mono-tech text-[10px] text-white/60 shrink-0 sr-only"
                        >
                          {uiCopy.liveNameLabel}
                        </label>
                        <input
                          id="hero-live-brand"
                          type="text"
                          value={customBrandName}
                          onChange={(e) => setCustomBrandName(e.target.value)}
                          placeholder={uiCopy.liveNamePlaceholder}
                          maxLength={24}
                          className="w-full sm:w-28 bg-transparent text-xs text-[#FFEC66] placeholder:text-white/45 focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                </div>

                  {/* Viewport Interior del Navegador */}
                  <div className="p-4 sm:p-5 bg-[#23202D] min-h-[385px] flex flex-col justify-center">
                  <div
                    ref={browserBodyRef}
                    className={`mx-auto transition-all duration-300 ${
                      isMobilePreview
                        ? 'w-full max-w-[295px] rounded-[22px] border-[3px] border-white/15 bg-[#17151E] p-3.5 shadow-2xl'
                        : 'w-full'
                    }`}
                  >
                    {isMobilePreview && (
                      <div
                        className="flex justify-center pb-2.5 mb-2 border-b border-white/10"
                        aria-hidden="true"
                      >
                        <span className="h-1 w-10 rounded-full bg-white/25" />
                      </div>
                    )}

                    {isLegacy ? (
                      <div className="relative rounded-xl bg-[#2B2933] border border-white/10 p-4 overflow-hidden">
                        <div
                          className="mb-3.5 rounded-lg px-3 py-2 text-[11px] font-bold leading-snug shadow-md"
                          style={{
                            backgroundColor: '#FFEC66',
                            color: '#212121',
                          }}
                        >
                          {browserShowcase.legacy.alertTag}
                        </div>

                        <div className="pb-3 mb-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10px] font-bold tracking-wide text-white/60">
                            {browserShowcase.legacy.brand}
                          </span>
                          <div className="flex flex-wrap gap-x-2 gap-y-1 text-[9px] text-white/45">
                            {browserShowcase.legacy.navItems.map((nav) => (
                              <span key={nav} className="underline decoration-white/20">
                                {nav}
                              </span>
                            ))}
                          </div>
                        </div>

                        <h3 className="text-sm sm:text-base font-semibold text-white/75 leading-snug mb-2">
                          {browserShowcase.legacy.headline}
                        </h3>

                        <p
                          className={`text-[11px] leading-[1.32] text-white/45 mb-4 ${
                            isMobilePreview ? 'line-clamp-4' : ''
                          }`}
                        >
                          {browserShowcase.legacy.body}
                        </p>

                        <div className="grid grid-cols-2 gap-2 mb-4 opacity-55" aria-hidden="true">
                          <div className="h-7 rounded bg-white/[0.06]" />
                          <div className="h-7 rounded bg-white/[0.06]" />
                        </div>

                        <div className="flex justify-end pt-2 border-t border-white/10">
                          <span className="inline-flex items-center gap-1 rounded px-2.5 py-1 text-[10px] bg-white/10 text-white/50">
                            <X className="h-3 w-3" aria-hidden="true" />
                            <span>{browserShowcase.legacy.buriedCta}</span>
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl bg-[#181620] border border-[#8652A8]/45 p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
                          <span className="text-xs font-bold tracking-tight text-white truncate">
                            {displayBrand}
                          </span>
                          <span
                            className="rounded-lg px-2.5 py-1 text-[10px] font-semibold shrink-0"
                            style={{ backgroundColor: '#8652A8', color: '#FFFFFF' }}
                          >
                            {browserShowcase.redesigned.topCta}
                          </span>
                        </div>

                        <p className="font-mono-tech text-[9px] tracking-[0.12em] text-[#FFEC66] mb-1.5">
                          {browserShowcase.redesigned.trustBadge}
                        </p>

                        <h3 className="text-base sm:text-lg font-bold text-white leading-snug mb-4">
                          {customBrandName.trim()
                            ? `${customBrandName.trim()} · ${browserShowcase.redesigned.headline}`
                            : browserShowcase.redesigned.headline}
                        </h3>

                        <div
                          className={`grid gap-2 mb-4 ${
                            isMobilePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                          }`}
                        >
                          {browserShowcase.redesigned.services.map((svc) => (
                            <div
                              key={svc.title}
                              className="rounded-lg bg-white/[0.05] border border-white/10 p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8652A8]/70"
                            >
                              <p className="text-[11px] font-semibold text-white mb-0.5">
                                {svc.title}
                              </p>
                              <p className="text-[10px] leading-snug text-white/70">{svc.detail}</p>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#FFEC66]">
                            <Star className="h-3 w-3 fill-[#FFEC66] shrink-0" aria-hidden="true" />
                            <span>{browserShowcase.redesigned.socialProof}</span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span
                              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-bold transition-transform duration-150 hover:scale-[1.03]"
                              style={{ backgroundColor: '#FFEC66', color: '#212121' }}
                            >
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span>{browserShowcase.redesigned.whatsappCta}</span>
                            </span>
                            <span className="inline-flex items-center rounded-lg px-3 py-1.5 text-[11px] font-semibold bg-[#8652A8] text-white">
                              {browserShowcase.redesigned.appointmentCta}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {isMobilePreview && (
                      <div className="flex justify-center pt-3" aria-hidden="true">
                        <span className="h-1 w-14 rounded-full bg-white/25" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-white/10 bg-[#14121C]">
                  <p className="font-mono-tech text-[11px] text-white/75 text-center">
                    {browserShowcase.footerHint}
                  </p>
                </div>
              </div>

              {/* Tarjeta Satélite Flotante Inferior Izquierda */}
              <div
                className="webs-float-reverse hidden sm:flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 border border-white/15 shadow-2xl absolute -bottom-4 -left-4 z-20"
                style={{
                  backgroundColor: '#252130',
                  color: '#FFFFFF',
                }}
              >
                <span
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg"
                  style={{ backgroundColor: '#8652A8', color: '#FFFFFF' }}
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-mono-tech text-[11px] font-semibold text-white">
                  {uiCopy.floatingPhoneAction}
                </span>
              </div>
            </div>
          </div>
        </header>
      </div>
    </section>

      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10">
        {/* SECCIÓN 01 · PARALLAX STORYTELLING CON MINI-ESPECÍMENES ANIMADOS POR CARD */}
        <section
          ref={costSectionRef}
          className="webs-cost-section py-16 sm:py-24"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Columna Izquierda Fija (Sticky) con Progreso Activo */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p
                className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-3"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {data.costEyebrow}
              </p>
              <h2
                className="section-heading text-2xl sm:text-4xl font-bold mb-4 max-w-[22ch]"
                style={{ color: 'var(--text-primary)' }}
              >
                {data.costTitle}
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed mb-8 max-w-[44ch]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {data.costSubtitle}
              </p>

              {/* Índice interactivo sincronizado con ScrollTrigger */}
              <div
                className="space-y-2.5 pt-5"
                style={{ borderTop: '1px solid var(--border-hairline)' }}
              >
                {data.costBlocks.map((block, idx) => {
                  const isActive = activeCostIdx === idx;
                  const shortCode = block.title.split(' · ')[0];
                  const shortTitle = block.title.split(' · ').slice(1).join(' · ');
                  return (
                    <button
                      key={block.title}
                      type="button"
                      onClick={() => scrollToCostCard(idx)}
                      className="w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all duration-200 hover:translate-x-1 cursor-pointer relative overflow-hidden"
                      style={{
                        backgroundColor: isActive ? 'var(--surface-elevated)' : 'transparent',
                        border: isActive
                          ? '1px solid var(--border-strong)'
                          : '1px solid transparent',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="h-5 w-[3px] rounded-full transition-all duration-300 shrink-0"
                        style={{
                          backgroundColor: isActive ? 'var(--accent-secondary)' : 'transparent',
                          transform: isActive ? 'scaleY(1)' : 'scaleY(0.35)',
                        }}
                      />
                      <span
                        className="font-mono-tech text-xs font-bold shrink-0"
                        style={{
                          color: isActive ? 'var(--accent-secondary)' : 'var(--text-muted)',
                        }}
                      >
                        {shortCode}
                      </span>
                      <span
                        className="text-xs sm:text-sm font-semibold truncate"
                        style={{
                          color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                        }}
                      >
                        {shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Columna Derecha: Cards Separadas con Capas Parallax + Mini Mockups Visuales */}
            <div className="lg:col-span-7 space-y-10 sm:space-y-14">
              {data.costBlocks.map((block, idx) => {
                const isActive = activeCostIdx === idx;
                const stepNum = block.title.split(' · ')[0];
                const stepTitle = block.title.split(' · ').slice(1).join(' · ');

                return (
                  <div
                    key={block.title}
                    ref={(el) => {
                      costCardRefs.current[idx] = el;
                    }}
                    className="relative"
                  >
                    <div
                      className="depth-card-lg rounded-[26px] p-7 sm:p-10 relative overflow-hidden transition-all duration-300 hover:-translate-y-1"
                      style={{
                        border: isActive
                          ? '1px solid var(--border-strong)'
                          : '1px solid var(--border-hairline)',
                      }}
                    >
                      {/* Numeral gigante parallax de fondo */}
                      <span
                        aria-hidden="true"
                        className="webs-parallax-layer pointer-events-none select-none absolute -right-2 -top-4 font-extrabold text-[5.5rem] sm:text-[7.5rem] leading-none opacity-[0.06]"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {stepNum}
                      </span>

                      <div className="relative z-10">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <span
                            className="font-mono-tech text-xs font-bold"
                            style={{ color: 'var(--accent-secondary)' }}
                          >
                            {stepNum}
                          </span>
                          <span
                            className="font-mono-tech text-[10px] tracking-[0.14em]"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {block.scenarioTag}
                          </span>
                        </div>

                        <h3
                          className="text-xl sm:text-2xl font-bold tracking-tight mb-3 max-w-[26ch]"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {stepTitle}
                        </h3>

                        <p
                          className="text-sm sm:text-base leading-relaxed mb-6 max-w-[54ch]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {block.description}
                        </p>

                        {/* Mini Visual Interactivo con Movimiento Parallax por Card */}
                        <div className="webs-parallax-layer rounded-2xl p-4 sm:p-5 bg-[#1B1922] border border-white/10 shadow-xl space-y-3">
                          {idx === 0 && (
                            <>
                              <div className="grid grid-cols-3 gap-2 text-[10px] font-mono-tech">
                                <span className="rounded-lg bg-white/[0.06] px-2.5 py-2 text-white/75 text-center truncate transition-transform duration-200 hover:scale-[1.03]">
                                  {uiCopy.costVisual1Left}
                                </span>
                                <span
                                  className="rounded-lg px-2.5 py-2 font-bold text-center truncate transition-transform duration-200 hover:scale-[1.03]"
                                  style={{ backgroundColor: '#FFEC66', color: '#212121' }}
                                >
                                  {uiCopy.costVisual1Mid}
                                </span>
                                <span className="rounded-lg bg-white/[0.06] px-2.5 py-2 text-white/75 text-center truncate transition-transform duration-200 hover:scale-[1.03]">
                                  {uiCopy.costVisual1Right}
                                </span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                                <div
                                  className="webs-timer-bar-fill h-full w-full origin-left rounded-full"
                                  style={{
                                    background: 'linear-gradient(90deg, #8652A8, #FFEC66)',
                                  }}
                                />
                              </div>
                              <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#FFEC66]">
                                <span>{uiCopy.costVisual1Timer}</span>
                                <span>03.0s</span>
                              </div>
                            </>
                          )}

                          {idx === 1 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 transition-transform duration-200 hover:-translate-y-0.5">
                                <p className="font-mono-tech text-[10px] text-white/55 mb-1">
                                  ✕ MOBILE ERROR
                                </p>
                                <p className="text-xs font-medium text-white/75">
                                  {uiCopy.costVisual2Bad}
                                </p>
                              </div>
                              <div className="rounded-xl bg-[#8652A8]/25 border border-[#8652A8]/60 p-3 transition-transform duration-200 hover:-translate-y-0.5">
                                <p className="font-mono-tech text-[10px] text-[#FFEC66] mb-1">
                                  ✓ RESPONSIVE UI
                                </p>
                                <p className="text-xs font-semibold text-white">
                                  {uiCopy.costVisual2Good}
                                </p>
                              </div>
                            </div>
                          )}

                          {idx === 2 && (
                            <div className="webs-flow-container flex flex-wrap items-center justify-between gap-2 text-xs">
                              {uiCopy.costVisual3Flow.map((node, fIdx) => (
                                <span
                                  key={node}
                                  className="webs-flow-node inline-flex items-center gap-2"
                                >
                                  <span
                                    className="rounded-lg px-3 py-1.5 font-semibold transition-transform duration-200 hover:scale-[1.04]"
                                    style={
                                      fIdx === 2
                                        ? { backgroundColor: '#FFEC66', color: '#212121' }
                                        : {
                                            backgroundColor: 'rgba(255,255,255,0.08)',
                                            color: '#FFFFFF',
                                          }
                                    }
                                  >
                                    {node}
                                  </span>
                                  {fIdx < uiCopy.costVisual3Flow.length - 1 && (
                                    <ArrowRight
                                      className="h-3.5 w-3.5 text-[#FFEC66]"
                                      aria-hidden="true"
                                    />
                                  )}
                                </span>
                              ))}
                            </div>
                          )}

                          <p className="text-xs leading-relaxed text-white/75 pt-2 border-t border-white/10">
                            {block.scenarioDetail}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECCIÓN 02 · SEGUNDO MOCKUP WEB INTERACTIVO CON MODO GUÍAS UI / FIGMA */}
        <section
          data-scroll-focus="exit-only"
          className="webs-process-section py-16 sm:py-24"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="webs-process-stagger mb-10">
            <p
              className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-2"
              style={{ color: 'var(--accent-secondary)' }}
            >
              {data.processEyebrow}
            </p>
            <h2
              className="section-heading text-2xl sm:text-4xl font-bold mb-3 max-w-[26ch]"
              style={{ color: 'var(--text-primary)' }}
            >
              {data.processTitle}
            </h2>
            <p
              className="text-sm sm:text-base leading-relaxed max-w-[58ch]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {data.processSubtitle}
            </p>
          </div>

          <div
            className="webs-process-stagger grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            onMouseEnter={() => setProcessPaused(true)}
            onMouseLeave={() => setProcessPaused(false)}
          >
            {/* Selector de las 3 Fases */}
            <div className="lg:col-span-5 space-y-3.5">
              {data.processSteps.map((step, idx) => {
                const isSelected = activeProcessIdx === idx;
                const stepCode = step.title.split(' · ')[0] ?? `0${idx + 1}`;
                const stepHeadline = step.title.split(' · ').slice(1).join(' · ') || step.title;

                return (
                  <button
                    key={step.title}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      lastProcessManualRef.current = Date.now();
                      setActiveProcessIdx(idx);
                      setActiveLayerIdx(0);
                    }}
                    className="w-full depth-card-lg rounded-[22px] p-5 sm:p-6 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer"
                    style={{
                      border: isSelected
                        ? '1px solid var(--border-strong)'
                        : '1px solid transparent',
                      backgroundColor: isSelected ? 'var(--surface-elevated)' : 'var(--surface)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <span
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono-tech text-xs font-bold transition-colors duration-200"
                        style={{
                          backgroundColor: isSelected ? 'var(--accent)' : 'var(--bg)',
                          color: isSelected ? 'var(--accent-contrast)' : 'var(--text-primary)',
                        }}
                      >
                        {stepCode}
                      </span>
                      <span
                        className="font-mono-tech text-[11px]"
                        style={{
                          color: isSelected ? 'var(--accent-secondary)' : 'var(--text-muted)',
                        }}
                      >
                        {step.tabLabel}
                      </span>
                    </div>

                    <h3
                      className="text-base sm:text-lg font-bold tracking-tight mb-1.5"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {stepHeadline}
                    </h3>
                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Segundo Mockup Interactivo con Toggle Vista Final / Guías Figma */}
            {activeProcessStep && (
              <div className="lg:col-span-7 relative">
                <div
                  className="rounded-[24px] overflow-hidden"
                  style={{
                    backgroundColor: '#191720',
                    boxShadow:
                      '0 32px 72px -18px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  {/* Barra Superior + Toggle Guías UI */}
                  <div className="px-4 py-3.5 border-b border-white/10 bg-[#14121A] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                      </div>
                      <span className="font-mono-tech text-[11px] text-white/75 truncate">
                        {activeProcessStep.mockupUrl}
                      </span>
                    </div>

                    <div className="inline-flex items-center rounded-lg p-0.5 bg-white/[0.06] border border-white/10">
                      <button
                        type="button"
                        aria-pressed={!showUiGuides}
                        onClick={() => {
                          lastProcessManualRef.current = Date.now();
                          setShowUiGuides(false);
                        }}
                        className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono-tech text-[10px] font-medium transition-colors cursor-pointer"
                        style={{
                          backgroundColor: !showUiGuides ? '#8652A8' : 'transparent',
                          color: !showUiGuides ? '#FFFFFF' : 'rgba(255,255,255,0.65)',
                        }}
                      >
                        <Eye className="h-3 w-3" aria-hidden="true" />
                        <span>{uiCopy.inspectorViewBtn}</span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={showUiGuides}
                        onClick={() => {
                          lastProcessManualRef.current = Date.now();
                          setShowUiGuides(true);
                        }}
                        className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono-tech text-[10px] font-medium transition-colors cursor-pointer"
                        style={{
                          backgroundColor: showUiGuides ? '#FFEC66' : 'transparent',
                          color: showUiGuides ? '#212121' : 'rgba(255,255,255,0.65)',
                        }}
                      >
                        <Layers className="h-3 w-3" aria-hidden="true" />
                        <span>{uiCopy.inspectorSpecsBtn}</span>
                      </button>
                    </div>
                  </div>

                  {/* Cuerpo Interactivo del Mockup */}
                  <div ref={processMockupRef} className="p-5 sm:p-7 bg-[#201E28] relative">
                    {showUiGuides && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-[#FFEC66]/45"
                      />
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#FFEC66]">
                        {activeProcessStep.mockupHeader}
                      </p>
                      <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-white/[0.08] text-white/80">
                        {showUiGuides ? uiCopy.specsGridTag : activeProcessStep.mockupBadge}
                      </span>
                    </div>

                    <div
                      className={
                        showUiGuides
                          ? 'rounded-xl border border-dashed border-[#8652A8] p-3 mb-2 bg-[#8652A8]/10'
                          : ''
                      }
                    >
                      {showUiGuides && (
                        <span className="inline-block font-mono-tech text-[9px] text-[#FFEC66] mb-1">
                          {uiCopy.specsH1Tag}
                        </span>
                      )}
                      <h3 className="text-lg sm:text-2xl font-bold text-white leading-snug mb-2">
                        {activeProcessStep.previewHeadline}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-[54ch]">
                        {activeProcessStep.previewSubcopy}
                      </p>
                    </div>

                    {/* Capas Interactivas Clicables Dentro del Mockup */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-5">
                      {activeProcessStep.interactiveItems.map((layer, lIdx) => {
                        const layerActive = activeLayerIdx === lIdx;
                        return (
                          <button
                            key={layer.id}
                            type="button"
                            aria-pressed={layerActive}
                            onClick={() => {
                              lastProcessManualRef.current = Date.now();
                              setActiveLayerIdx(lIdx);
                            }}
                            className="webs-process-layer-chip rounded-xl p-3 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                            style={{
                              backgroundColor: layerActive
                                ? 'rgba(134, 82, 168, 0.36)'
                                : 'rgba(255, 255, 255, 0.04)',
                              border: layerActive
                                ? '1px solid rgba(255, 236, 102, 0.5)'
                                : showUiGuides
                                ? '1px dashed rgba(255, 236, 102, 0.32)'
                                : '1px solid rgba(255, 255, 255, 0.09)',
                            }}
                          >
                            <p className="font-mono-tech text-[10px] text-[#FFEC66] mb-1">
                              0{lIdx + 1}
                            </p>
                            <p className="text-xs font-semibold text-white">{layer.label}</p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Detalle de Capa + Botón CTA */}
                    {activeLayerItem && (
                      <div
                        key={`${activeProcessIdx}-${activeLayerIdx}`}
                        className="rounded-xl bg-[#16141C] border border-white/10 p-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-prototype-enter"
                      >
                        <div>
                          <p className="font-mono-tech text-[10px] text-[#FFEC66] mb-1">
                            {showUiGuides
                              ? uiCopy.specsCtaTag
                              : activeLayerItem.label.toUpperCase()}
                          </p>
                          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                            {activeLayerItem.detail}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={scrollToForm}
                          className="group shrink-0 inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-bold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                          style={{ backgroundColor: '#FFEC66', color: '#212121' }}
                        >
                          <span>{activeProcessStep.previewAction}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    )}

                    {/* Barra de progreso visual entre las 3 fases */}
                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                      {data.processSteps.map((step, sIdx) => (
                        <button
                          key={step.tabLabel}
                          type="button"
                          onClick={() => {
                            lastProcessManualRef.current = Date.now();
                            setActiveProcessIdx(sIdx);
                            setActiveLayerIdx(0);
                          }}
                          className="text-left group cursor-pointer"
                        >
                          <span
                            className="block h-1 rounded-full mb-1.5 transition-all duration-300"
                            style={{
                              backgroundColor:
                                sIdx <= activeProcessIdx ? '#FFEC66' : 'rgba(255,255,255,0.14)',
                            }}
                          />
                          <span className="font-mono-tech text-[10px] text-white/60 group-hover:text-white transition-colors">
                            {step.tabLabel}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECCIÓN 03 · BÚSQUEDA MÓVIL Y SEGUNDO MOCKUP MOBILE CON TAMAÑO FIJO */}
        <section
          className="webs-mobile-section py-16 sm:py-24"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Columna Izquierda: Datos y 3 Métricas */}
            <div className="lg:col-span-6">
              <p
                className="webs-mobile-stagger font-mono-tech text-xs font-medium tracking-[0.14em] mb-3"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {mobileSearch.eyebrow}
              </p>

              <h2
                className="webs-mobile-stagger section-heading text-2xl sm:text-4xl font-bold mb-4 max-w-[24ch]"
                style={{ color: 'var(--text-primary)' }}
              >
                {mobileSearch.title}
              </h2>

              <p
                className="webs-mobile-stagger text-sm sm:text-base leading-relaxed mb-8 max-w-[54ch]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {mobileSearch.subtitle}
              </p>

              {/* 3 Métricas en Tarjetas Limpias */}
              <div className="webs-metrics-grid grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
                {mobileSearch.metrics.map((metric) => (
                  <div
                    key={metric.value}
                    className="webs-metric-card depth-card-lg rounded-2xl p-4 sm:p-5 transition-all duration-200 hover:-translate-y-1"
                    style={{ border: '1px solid var(--border-hairline)' }}
                  >
                    <p
                      className="font-mono-tech text-2xl sm:text-[1.65rem] font-extrabold tracking-tight mb-1"
                      style={{ color: 'var(--accent-secondary)' }}
                    >
                      {metric.value}
                    </p>
                    <p
                      className="text-xs leading-snug font-medium"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Botones Interactivos para Alternar Recorrido del Smartphone */}
              <div
                className="webs-mobile-stagger flex flex-wrap items-center gap-2.5"
                onMouseEnter={() => setMobilePaused(true)}
                onMouseLeave={() => setMobilePaused(false)}
              >
                <button
                  type="button"
                  aria-pressed={mobileJourney === 'good'}
                  onClick={() => {
                    lastMobileManualRef.current = Date.now();
                    setMobileJourney('good');
                    setMobileStep(0);
                    setPhoneMenuOpen(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                  style={{
                    backgroundColor:
                      mobileJourney === 'good' ? 'var(--accent)' : 'var(--surface-elevated)',
                    color:
                      mobileJourney === 'good'
                        ? 'var(--accent-contrast)'
                        : 'var(--text-primary)',
                  }}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{mobileSearch.journeyGoodLabel}</span>
                </button>

                <button
                  type="button"
                  aria-pressed={mobileJourney === 'bad'}
                  onClick={() => {
                    lastMobileManualRef.current = Date.now();
                    setMobileJourney('bad');
                    setMobileStep(0);
                    setPhoneMenuOpen(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                  style={{
                    backgroundColor:
                      mobileJourney === 'bad' ? '#FFEC66' : 'var(--surface-elevated)',
                    color: mobileJourney === 'bad' ? '#212121' : 'var(--text-primary)',
                  }}
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{mobileSearch.journeyBadLabel}</span>
                </button>
              </div>
            </div>

            {/* Columna Derecha: Segundo Mockup Mobile con Tamaño Fijo de iPhone */}
            <div
              className="webs-mobile-stagger lg:col-span-6 relative"
              onMouseEnter={() => setMobilePaused(true)}
              onMouseLeave={() => setMobilePaused(false)}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full opacity-20 blur-3xl"
                style={{
                  background:
                    mobileJourney === 'good'
                      ? 'radial-gradient(circle, var(--accent), transparent 65%)'
                      : 'radial-gradient(circle, #FFEC66, transparent 65%)',
                }}
              />

              <div
                ref={mobilePhoneShellRef}
                className="mx-auto w-[300px] sm:w-[320px] relative z-10"
              >
                {/* Carcasa Fija de Smartphone con Botones Laterales */}
                <div className="relative">
                  {/* Botones físicos laterales izquierdos */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[3px] top-24 h-7 w-[3px] rounded-l bg-[#3B3844]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l bg-[#3B3844]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[3px] top-52 h-12 w-[3px] rounded-l bg-[#3B3844]"
                  />
                  {/* Botón lateral derecho */}
                  <span
                    aria-hidden="true"
                    className="absolute -right-[3px] top-40 h-16 w-[3px] rounded-r bg-[#3B3844]"
                  />

                  <div
                    className="h-[636px] w-full rounded-[44px] p-[11px] flex flex-col"
                    style={{
                      backgroundColor: '#222126',
                      boxShadow:
                        '0 34px 74px -18px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(255, 255, 255, 0.14), inset 0 1px 2px rgba(255, 255, 255, 0.18)',
                    }}
                  >
                    {/* Pantalla Interna Fija */}
                    <div className="flex-1 rounded-[34px] bg-[#121215] overflow-hidden border border-black flex flex-col relative">
                      {/* Barra de Estado iOS + Dynamic Island */}
                      <div className="px-5 pt-3 pb-2 flex items-center justify-between text-[11px] font-semibold text-white bg-[#121215] shrink-0">
                        <span className="tabular-nums tracking-tight w-10">9:41</span>
                        <span
                          className="h-[22px] w-[82px] rounded-full bg-black border border-white/[0.06]"
                          aria-hidden="true"
                        />
                        <span className="inline-flex items-center justify-end gap-1.5 w-12 text-white">
                          <span className="inline-flex items-end gap-[1.5px] h-2.5" aria-hidden="true">
                            <span className="w-[2px] h-1 bg-white rounded-xs" />
                            <span className="w-[2px] h-1.5 bg-white rounded-xs" />
                            <span className="w-[2px] h-2 bg-white rounded-xs" />
                            <span className="w-[2px] h-2.5 bg-white rounded-xs" />
                          </span>
                          <Wifi className="h-3 w-3" aria-hidden="true" />
                          <BatteryFull className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      {/* Selector Compacto de Pasos 1 - 2 - 3 */}
                      <div className="px-3.5 py-1.5 border-y border-white/[0.08] bg-[#16151B] grid grid-cols-3 gap-1 shrink-0">
                        {[0, 1, 2].map((s) => {
                          const idx = s as 0 | 1 | 2;
                          const active = mobileStep === idx;
                          return (
                            <button
                              key={s}
                              type="button"
                              onClick={() => {
                                lastMobileManualRef.current = Date.now();
                                setMobileStep(idx);
                                setPhoneMenuOpen(false);
                              }}
                              className="rounded-md py-1 font-mono-tech text-[10px] font-semibold transition-all duration-150 cursor-pointer"
                              style={{
                                backgroundColor: active
                                  ? mobileJourney === 'good'
                                    ? '#FFEC66'
                                    : 'rgba(255, 236, 102, 0.22)'
                                  : 'transparent',
                                color: active
                                  ? mobileJourney === 'good'
                                    ? '#18181B'
                                    : '#FFEC66'
                                  : 'rgba(255,255,255,0.58)',
                              }}
                            >
                              {mobileSearch.stepPrefix} {s + 1}
                            </button>
                          );
                        })}
                      </div>

                      {/* Contenido Interno de Pantalla con Tamaño Fijo */}
                      <div
                        ref={mobileScreenRef}
                        className="flex-1 flex flex-col justify-between overflow-hidden relative"
                      >
                        {mobileJourney === 'good' ? (
                          <>
                            {mobileStep === 0 && (
                              <div className="p-4 flex-1 flex flex-col justify-between">
                                <div className="space-y-3.5">
                                  <div className="flex items-center gap-2 rounded-xl bg-white/[0.06] border border-white/10 px-3 py-2.5">
                                    <Search
                                      className="h-3.5 w-3.5 text-white/55 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span className="text-[11px] text-white/85 truncate">
                                      {mobileSearch.goodSteps.searchQuery}
                                    </span>
                                  </div>

                                  <div className="rounded-2xl bg-[#1A1822] border border-[#8652A8]/55 p-4 space-y-2.5">
                                    <p className="font-mono-tech text-[10px] text-[#FFEC66]">
                                      {mobileSearch.goodSteps.tab}
                                    </p>
                                    <h3 className="text-base font-bold text-white">
                                      {mobileSearch.goodSteps.businessName}
                                    </h3>
                                    <p className="text-[11px] font-medium text-[#FFEC66]">
                                      {mobileSearch.goodSteps.rating}
                                    </p>
                                    <p className="text-xs leading-relaxed text-white/75">
                                      {mobileSearch.goodSteps.snippet}
                                    </p>
                                    <button
                                      type="button"
                                      onClick={() => setMobileStep(1)}
                                      className="w-full mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-bold cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
                                      style={{ backgroundColor: '#FFEC66', color: '#18181B' }}
                                    >
                                      <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>{mobileSearch.goodSteps.actionBtn} →</span>
                                    </button>
                                  </div>
                                </div>

                                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-tech text-white/60">
                                  <span>{mobileSearch.stepPrefix} 1 / 3</span>
                                  <button
                                    type="button"
                                    onClick={() => setMobileStep(1)}
                                    className="text-[#FFEC66] font-semibold hover:underline cursor-pointer"
                                  >
                                    {mobileSearch.nextStepLabel} →
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* PASO 2 (POR DEFECTO): DISEÑO FIEL AL MOCKUP DE REFERENCIA */}
                            {mobileStep === 1 && (
                              <div className="flex-1 flex flex-col justify-between bg-[#121215] relative overflow-hidden">
                                {/* Menú Desplegable Micro-interactivo */}
                                {phoneMenuOpen && (
                                  <div className="absolute inset-x-0 top-10 z-30 bg-[#18171D]/95 backdrop-blur-md border-y border-white/10 px-4 py-3 space-y-2 shadow-2xl">
                                    {uiCopy.phoneMenuItems.map((menuItem, mIdx) => (
                                      <button
                                        key={menuItem}
                                        type="button"
                                        onClick={() => {
                                          setPhoneMenuOpen(false);
                                          if (mIdx === 2) setMobileStep(2);
                                        }}
                                        className="w-full flex items-center justify-between py-1.5 text-left text-xs font-semibold text-white hover:text-[#FFEC66] transition-colors cursor-pointer"
                                      >
                                        <span>{menuItem}</span>
                                        <ArrowRight className="h-3 w-3 text-[#FFEC66]" aria-hidden="true" />
                                      </button>
                                    ))}
                                  </div>
                                )}

                                {/* Parte Superior: Navbar + Eyebrow + Headline + CTAs */}
                                <div className="px-4 pt-3 pb-3 relative z-10">
                                  {/* Navbar de la Web Móvil */}
                                  <div className="webs-phone-hero-item flex items-center justify-between mb-4">
                                    <span className="text-[12px] font-extrabold tracking-wide uppercase text-white">
                                      <span className="text-[#FFEC66]">
                                        {uiCopy.phoneNavBrandPrefix}
                                      </span>{' '}
                                      {uiCopy.phoneNavBrandSuffix}
                                    </span>

                                    <button
                                      type="button"
                                      aria-label="Menú móvil"
                                      onClick={() => setPhoneMenuOpen((prev) => !prev)}
                                      className="p-1.5 -mr-1 text-white/85 hover:text-[#FFEC66] transition-colors cursor-pointer"
                                    >
                                      {phoneMenuOpen ? (
                                        <X className="h-4 w-4" aria-hidden="true" />
                                      ) : (
                                        <span className="flex flex-col gap-[4px] w-4" aria-hidden="true">
                                          <span className="h-[1.5px] w-full bg-current" />
                                          <span className="h-[1.5px] w-full bg-current" />
                                        </span>
                                      )}
                                    </button>
                                  </div>

                                  {/* Eyebrow con línea amarilla */}
                                  <div className="webs-phone-hero-item flex items-center gap-2 mb-2.5">
                                    <span className="h-[1.5px] w-5 bg-[#FFEC66]" aria-hidden="true" />
                                    <span className="font-mono-tech text-[9px] font-semibold tracking-[0.14em] text-[#FFEC66]">
                                      {uiCopy.phoneEyebrow}
                                    </span>
                                  </div>

                                  {/* Titular Hero Bold en Mayúsculas */}
                                  <h3 className="webs-phone-hero-item text-[1.62rem] font-extrabold leading-[1.03] tracking-tight uppercase text-white mb-2.5">
                                    {uiCopy.phoneHeadlineLine1}{' '}
                                    <span className="text-[#FFEC66]">
                                      {uiCopy.phoneHeadlineAccent}
                                    </span>
                                    <br />
                                    {uiCopy.phoneHeadlineLine3}
                                  </h3>

                                  {/* Subtítulo 2 líneas */}
                                  <p className="webs-phone-hero-item text-[11px] leading-[1.42] text-white/65 mb-4 max-w-[30ch]">
                                    {uiCopy.phoneSubcopy}
                                  </p>

                                  {/* Botón Amarillo Principal + Link Secundario */}
                                  <div className="webs-phone-hero-item flex items-center gap-3.5">
                                    <button
                                      type="button"
                                      onClick={() => setMobileStep(2)}
                                      className="micro-sheen relative overflow-hidden rounded-[3px] px-3.5 py-2.5 text-[10px] font-extrabold tracking-wider uppercase transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                                      style={{
                                        backgroundColor: '#FFEC66',
                                        color: '#18181B',
                                      }}
                                    >
                                      {uiCopy.phonePrimaryCta}
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => setMobileStep(2)}
                                      className="group inline-flex items-center gap-1 text-[11px] font-semibold text-white hover:text-[#FFEC66] transition-colors cursor-pointer"
                                    >
                                      <span>{uiCopy.phoneSecondaryCta}</span>
                                      <ArrowRight
                                        className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5"
                                        aria-hidden="true"
                                      />
                                    </button>
                                  </div>
                                </div>

                                {/* Zona Visual Inferior con Franja Diagonal Amarilla/Negra + 3 Badges Rectangulares */}
                                <div className="webs-phone-hero-item relative flex-1 mt-1 flex flex-col justify-end overflow-hidden bg-[#19181F]">
                                  {/* Franja Diagonal */}
                                  <div
                                    aria-hidden="true"
                                    className="hazard-stripe-bar absolute -top-2 -left-4 -right-4 h-3 -rotate-[4deg] z-20 shadow-md"
                                  />

                                  {/* Escena Visual Oscura Estilizada (Fondo con Profundidad UI + Destello Violeta/Amarillo) */}
                                  <div
                                    aria-hidden="true"
                                    className="absolute inset-0"
                                    style={{
                                      background:
                                        'radial-gradient(circle at 75% 28%, rgba(134, 82, 168, 0.35), transparent 58%), radial-gradient(circle at 20% 70%, rgba(255, 236, 102, 0.14), transparent 55%), linear-gradient(180deg, #17161D 0%, #0E0D12 100%)',
                                    }}
                                  />

                                  {/* Tarjeta Visual Interior Sutil */}
                                  <div className="relative z-10 px-4 pt-6 pb-3 flex-1 flex flex-col justify-between">
                                    <div className="rounded-lg border border-white/10 bg-black/40 backdrop-blur-sm p-3">
                                      <div className="flex items-center justify-between gap-2 mb-1.5">
                                        <span className="font-mono-tech text-[9px] tracking-[0.12em] text-[#FFEC66]">
                                          {uiCopy.phoneShowcaseTag}
                                        </span>
                                        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
                                      </div>
                                      <p className="text-xs font-bold text-white mb-2">
                                        {uiCopy.phoneShowcaseTitle}
                                      </p>
                                      <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
                                        <div className="h-1.5 rounded bg-[#FFEC66]/75" />
                                        <div className="h-1.5 rounded bg-[#8652A8]/80" />
                                        <div className="h-1.5 rounded bg-white/25" />
                                      </div>
                                    </div>

                                    {/* 3 Etiquetas Rectangulares Inferiores idénticas al diseño */}
                                    <div className="grid grid-cols-3 gap-1.5 pt-2">
                                      {uiCopy.phoneTrustChips.map((chip) => (
                                        <span
                                          key={chip}
                                          className="border border-white/25 bg-black/55 backdrop-blur-sm px-1.5 py-1.5 text-center font-mono-tech text-[8px] font-semibold tracking-wider text-white/90 truncate"
                                        >
                                          {chip}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}

                            {mobileStep === 2 && (
                              <div className="p-5 flex-1 flex flex-col justify-between">
                                <div className="rounded-2xl bg-[#191722] border border-[#8652A8]/55 p-5 text-center space-y-3 my-auto">
                                  <div
                                    className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full shadow-lg"
                                    style={{ backgroundColor: '#8652A8', color: '#FFFFFF' }}
                                  >
                                    <Check className="h-5 w-5" aria-hidden="true" />
                                  </div>
                                  <p className="font-mono-tech text-[10px] font-bold text-[#FFEC66]">
                                    {mobileSearch.goodSteps.confirmBadge}
                                  </p>
                                  <h3 className="text-lg font-bold text-white">
                                    {mobileSearch.goodSteps.confirmTitle}
                                  </h3>
                                  <p className="text-xs leading-relaxed text-white/75">
                                    {mobileSearch.goodSteps.confirmDetail}
                                  </p>
                                </div>

                                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-tech text-white/60">
                                  <span>{mobileSearch.stepPrefix} 3 / 3</span>
                                  <button
                                    type="button"
                                    onClick={() => setMobileStep(1)}
                                    className="inline-flex items-center gap-1 text-[#FFEC66] font-semibold hover:underline cursor-pointer"
                                  >
                                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                                    <span>{mobileSearch.replayLabel}</span>
                                  </button>
                                </div>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="p-4 flex-1 flex flex-col justify-between">
                            {mobileStep === 0 && (
                              <div className="space-y-3.5">
                                <div className="flex items-center gap-2 rounded-xl bg-white/[0.06] border border-white/10 px-3 py-2.5">
                                  <Search
                                    className="h-3.5 w-3.5 text-white/55 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span className="text-[11px] text-white/80 truncate">
                                    {mobileSearch.badSteps.searchQuery}
                                  </span>
                                </div>

                                <div className="rounded-2xl bg-[#27242E] border border-white/10 p-4 space-y-2.5">
                                  <p className="font-mono-tech text-[10px] text-white/55">
                                    {mobileSearch.badSteps.tab}
                                  </p>
                                  <h3 className="text-sm font-bold text-white/85">
                                    {mobileSearch.badSteps.businessName}
                                  </h3>
                                  <p className="text-[11px] text-white/60">
                                    {mobileSearch.badSteps.rating}
                                  </p>
                                  <p className="text-xs leading-relaxed text-white/60">
                                    {mobileSearch.badSteps.snippet}
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => setMobileStep(1)}
                                    className="w-full mt-2 rounded-xl py-2.5 text-xs font-semibold bg-white/12 text-white hover:bg-white/20 transition-colors cursor-pointer"
                                  >
                                    {mobileSearch.badSteps.actionBtn} →
                                  </button>
                                </div>
                              </div>
                            )}

                            {mobileStep === 1 && (
                              <div className="rounded-2xl bg-[#27242E] border border-white/10 p-4 space-y-3.5 my-auto">
                                <div className="flex items-center justify-between gap-2">
                                  <div
                                    className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10px] font-bold"
                                    style={{ backgroundColor: '#FFEC66', color: '#212121' }}
                                  >
                                    <X className="h-3 w-3" aria-hidden="true" />
                                    <span>{mobileSearch.badSteps.errorTag}</span>
                                  </div>
                                  <Loader2
                                    className="h-4 w-4 text-white/55 animate-spin"
                                    aria-hidden="true"
                                  />
                                </div>
                                <h3 className="text-base font-bold text-white leading-snug">
                                  {mobileSearch.badSteps.errorTitle}
                                </h3>
                                <p className="text-xs leading-relaxed text-white/65">
                                  {mobileSearch.badSteps.errorDetail}
                                </p>
                                <div className="space-y-1.5 opacity-45 py-2" aria-hidden="true">
                                  <div className="h-2.5 w-3/4 rounded bg-white/20" />
                                  <div className="h-2.5 w-full rounded bg-white/15" />
                                  <div className="h-2.5 w-2/3 rounded bg-white/15" />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setMobileStep(2)}
                                  className="w-full rounded-xl py-2.5 text-xs font-semibold bg-white/12 text-white hover:bg-white/20 transition-colors cursor-pointer"
                                >
                                  {mobileSearch.badSteps.errorActionBtn} →
                                </button>
                              </div>
                            )}

                            {mobileStep === 2 && (
                              <div className="rounded-2xl bg-[#27242E] border border-white/10 p-5 space-y-3.5 my-auto">
                                <span
                                  className="inline-block rounded-md px-2.5 py-1 font-mono-tech text-[10px] font-bold"
                                  style={{ backgroundColor: '#FFEC66', color: '#212121' }}
                                >
                                  {mobileSearch.badSteps.lostBadge}
                                </span>
                                <h3 className="text-base font-bold text-white leading-snug">
                                  {mobileSearch.badSteps.lostTitle}
                                </h3>
                                <p className="text-xs leading-relaxed text-white/70">
                                  {mobileSearch.badSteps.lostDetail}
                                </p>
                                <div className="rounded-xl bg-[#181620] border border-[#8652A8]/50 p-3">
                                  <p className="text-[11px] font-semibold text-[#FFEC66]">
                                    {mobileSearch.badSteps.competitorName}
                                  </p>
                                </div>
                              </div>
                            )}

                            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-tech text-white/60">
                              <span>
                                {mobileSearch.stepPrefix} {mobileStep + 1} / 3
                              </span>
                              {mobileStep < 2 ? (
                                <button
                                  type="button"
                                  onClick={() => setMobileStep((prev) => (prev === 0 ? 1 : 2))}
                                  className="text-[#FFEC66] font-semibold hover:underline cursor-pointer"
                                >
                                  {mobileSearch.nextStepLabel} →
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setMobileStep(0)}
                                  className="inline-flex items-center gap-1 text-[#FFEC66] font-semibold hover:underline cursor-pointer"
                                >
                                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                                  <span>{mobileSearch.replayLabel}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Barra Inferior Home iOS */}
                      <div className="py-2 bg-[#0E0D12] flex justify-center shrink-0" aria-hidden="true">
                        <span className="h-1 w-24 rounded-full bg-white/80" />
                      </div>
                    </div>
                  </div>
                </div>

                <p
                  className="font-mono-tech text-[11px] text-center mt-3"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {uiCopy.tapHint}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 04 · BENTO GRID ASIMÉTRICO ("Qué incluye.") CON APARICIÓN DE UNA EN UNA */}
        <section
          className="webs-bento-section py-16 sm:py-24"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div data-scroll-focus="exit-only" className="webs-bento-header mb-10 sm:mb-12">
            <p
              className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-2"
              style={{ color: 'var(--accent-secondary)' }}
            >
              {data.bento.eyebrow}
            </p>
            <h2
              className="display-headline text-3xl sm:text-5xl font-extrabold"
              style={{ color: 'var(--text-primary)' }}
            >
              {data.bento.title}
            </h2>
          </div>

          <div className="webs-bento-grid grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Tarjeta 1 (Ancha, 2 columnas, fondo oscuro de alto contraste #18161E) */}
            <div
              onMouseEnter={() => setBentoDemoPaused(true)}
              onMouseLeave={() => setBentoDemoPaused(false)}
              className="webs-bento-card md:col-span-8 rounded-[24px] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: '#18161E',
                boxShadow: '0 28px 64px -18px rgba(0, 0, 0, 0.58)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
                  {data.bento.card1Title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-white/75 max-w-[46ch]">
                  {data.bento.card1Subtitle}
                </p>
              </div>

              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {data.bento.card1Pills.map((demoName, idx) => {
                    const active = activeDemoIdx === idx;
                    return (
                      <button
                        key={demoName}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveDemoIdx(idx)}
                        className="rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                        style={{
                          backgroundColor: active ? '#FFEC66' : 'rgba(255, 255, 255, 0.08)',
                          color: active ? '#212121' : '#FFFFFF',
                          border: active
                            ? '1px solid #FFEC66'
                            : '1px solid rgba(255, 255, 255, 0.12)',
                        }}
                      >
                        {demoName}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono-tech">
                  <span className="text-white/60">{data.bento.card1FooterLabel}</span>
                  <span className="text-[#FFEC66] truncate ml-2">
                    {data.bento.card1Pills[activeDemoIdx]}
                  </span>
                </div>
              </div>
            </div>

            {/* Tarjeta 2 (1 columna: Hecha para el móvil.) */}
            <div
              onMouseEnter={() => setBentoMobilePaused(true)}
              onMouseLeave={() => setBentoMobilePaused(false)}
              className="webs-bento-card md:col-span-4 depth-card-lg rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <div className="mb-6">
                <h3
                  className="text-xl font-bold tracking-tight mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {data.bento.card2Title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {data.bento.card2Subtitle}
                </p>
              </div>

              <div
                className="rounded-2xl p-3.5 space-y-3"
                style={{
                  backgroundColor: 'var(--bg)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    aria-pressed={activeBentoMobileAction === 'call'}
                    onClick={() => setActiveBentoMobileAction('call')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-bold transition-all duration-200 cursor-pointer"
                    style={{
                      backgroundColor:
                        activeBentoMobileAction === 'call'
                          ? 'var(--accent)'
                          : 'var(--surface-elevated)',
                      color:
                        activeBentoMobileAction === 'call'
                          ? 'var(--accent-contrast)'
                          : 'var(--text-primary)',
                    }}
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{data.bento.card2CallBtn}</span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={activeBentoMobileAction === 'wa'}
                    onClick={() => setActiveBentoMobileAction('wa')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-bold transition-all duration-200 cursor-pointer"
                    style={{
                      backgroundColor:
                        activeBentoMobileAction === 'wa' ? '#25D366' : 'var(--surface-elevated)',
                      color:
                        activeBentoMobileAction === 'wa' ? '#102A18' : 'var(--text-primary)',
                    }}
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{data.bento.card2WhatsappBtn}</span>
                  </button>
                </div>

                <div className="flex justify-center pt-1" aria-hidden="true">
                  <span
                    className="h-1 w-20 rounded-full opacity-45"
                    style={{ backgroundColor: 'var(--text-primary)' }}
                  />
                </div>
              </div>
            </div>

            {/* Tarjeta 3 (Ancha: WhatsApp y formulario.) */}
            <div
              className="webs-bento-card md:col-span-6 depth-card-lg rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <div className="mb-6">
                <h3
                  className="text-xl font-bold tracking-tight mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {data.bento.card3Title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {data.bento.card3Subtitle}
                </p>
              </div>

              <div className="space-y-3">
                {/* Burbuja de chat WhatsApp verde/clara con doble check */}
                <div className="flex justify-end">
                  <div
                    className="max-w-[92%] rounded-2xl rounded-br-sm px-4 py-3 shadow-sm"
                    style={{
                      backgroundColor: '#E6F9EC',
                      color: '#13331F',
                      border: '1px solid rgba(29, 138, 78, 0.25)',
                    }}
                  >
                    <p className="text-xs sm:text-[13px] font-medium leading-snug mb-1">
                      “{data.bento.card3ChatMsg}”
                    </p>
                    <div className="flex items-center justify-end gap-1 text-[10px] font-mono-tech text-[#1D8A4E]">
                      <span>17:42</span>
                      <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Tarjeta inferior de Formulario de tu web */}
                <div
                  className="rounded-2xl p-3.5 sm:p-4"
                  style={{
                    backgroundColor: 'var(--bg)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  <p
                    className="font-mono-tech text-[10px] font-semibold tracking-wider uppercase mb-1"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    {data.bento.card3FormLabel}
                  </p>
                  <p
                    className="text-xs sm:text-[13px] leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    “{data.bento.card3FormMsg}”
                  </p>
                </div>
              </div>
            </div>

            {/* Tarjeta 4 (Ancha: Dominio a tu nombre.) */}
            <div
              className="webs-bento-card md:col-span-6 depth-card-lg rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <div className="mb-6">
                <h3
                  className="text-xl font-bold tracking-tight mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {data.bento.card4Title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {data.bento.card4Subtitle}
                </p>
              </div>

              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  backgroundColor: 'var(--bg)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div
                  className="px-3.5 py-2.5 flex items-center gap-2 border-b"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <Lock
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: 'var(--accent-secondary)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="font-mono-tech text-xs font-semibold truncate"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {data.bento.card4Domain}
                  </span>
                </div>

                <div className="p-3.5 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-3">
                    <span style={{ color: 'var(--text-muted)' }}>{data.bento.card4OwnerLabel}</span>
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {data.bento.card4OwnerValue}
                    </span>
                  </div>
                  <div
                    className="flex items-center justify-between gap-3 pt-2 border-t"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <span style={{ color: 'var(--text-muted)' }}>
                      {data.bento.card4PropertyLabel}
                    </span>
                    <span
                      className="font-mono-tech text-[11px] font-bold"
                      style={{ color: 'var(--accent-secondary)' }}
                    >
                      {data.bento.card4PropertyValue}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta 5 (1 columna: Conectada con Google.) */}
            <div
              onMouseEnter={() => setBentoGooglePaused(true)}
              onMouseLeave={() => setBentoGooglePaused(false)}
              className="webs-bento-card md:col-span-4 depth-card-lg rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <div className="mb-6">
                <h3
                  className="text-xl font-bold tracking-tight mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {data.bento.card5Title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {data.bento.card5Subtitle}
                </p>
              </div>

              <div
                className="rounded-2xl p-3.5 space-y-3"
                style={{
                  backgroundColor: 'var(--bg)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p
                      className="text-xs sm:text-sm font-bold leading-snug"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {data.bento.card5BusinessName}
                    </p>
                    <p className="font-mono-tech text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      {data.bento.card5Status}
                    </p>
                  </div>
                  <span
                    className="mt-1 h-2.5 w-2.5 rounded-full bg-[#22C55E] shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {data.bento.card5Actions.map((actionLabel, aIdx) => {
                    const selected = activeGoogleActionIdx === aIdx;
                    const Icon = aIdx === 0 ? Globe : aIdx === 1 ? Navigation : Phone;
                    return (
                      <button
                        key={actionLabel}
                        type="button"
                        onClick={() => setActiveGoogleActionIdx(aIdx)}
                        className="flex flex-col items-center justify-center gap-1 rounded-xl py-2 px-1 text-[10px] font-semibold transition-all duration-150 cursor-pointer"
                        style={{
                          backgroundColor: selected
                            ? 'var(--accent)'
                            : 'var(--surface-elevated)',
                          color: selected ? 'var(--accent-contrast)' : 'var(--text-primary)',
                        }}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="truncate max-w-full">{actionLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Tarjeta 6 (Ancha: Legal desde el primer día.) */}
            <div
              className="webs-bento-card md:col-span-8 depth-card-lg rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <div className="mb-6">
                <h3
                  className="text-xl font-bold tracking-tight mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {data.bento.card6Title}
                </h3>
                <p
                  className="text-sm leading-relaxed max-w-[52ch]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {data.bento.card6Subtitle}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {data.bento.card6Docs.map((docLabel) => (
                    <div
                      key={docLabel}
                      className="rounded-xl px-4 py-3 flex items-center justify-between gap-3"
                      style={{
                        backgroundColor: 'var(--bg)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <FileText
                          className="h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-secondary)' }}
                          aria-hidden="true"
                        />
                        <span
                          className="text-xs sm:text-sm font-semibold truncate"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {docLabel}
                        </span>
                      </span>
                      <span
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full shrink-0"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-contrast)',
                        }}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                  ))}
                </div>
                <p className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {data.bento.card6Note}
                </p>
              </div>
            </div>

            {/* Tarjeta 7 (1 columna: Sin cookies.) */}
            <div
              className="webs-bento-card md:col-span-4 depth-card-lg rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <div className="mb-6">
                <h3
                  className="text-xl font-bold tracking-tight mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {data.bento.card7Title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {data.bento.card7Subtitle}
                </p>
              </div>

              <div className="space-y-2">
                <div
                  className="rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--bg)',
                    border: '1px solid var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#22C55E]"
                    aria-hidden="true"
                  />
                  <span>{data.bento.card7Row1.replace(/^🔒\s*/, '')}</span>
                </div>
                <div
                  className="rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--bg)',
                    border: '1px solid var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Cookie
                    className="h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent-secondary)' }}
                    aria-hidden="true"
                  />
                  <span>{data.bento.card7Row2.replace(/^🍪\s*/, '')}</span>
                </div>
              </div>
            </div>

            {/* Tarjeta 8 (Ancha: Publicación comprobada.) */}
            <div
              className="webs-bento-card md:col-span-8 depth-card-lg rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <div className="mb-6">
                <h3
                  className="text-xl font-bold tracking-tight mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {data.bento.card8Title}
                </h3>
                <p
                  className="text-sm leading-relaxed max-w-[52ch]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {data.bento.card8Subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {data.bento.card8Checks.map((checkItem) => (
                  <div
                    key={checkItem}
                    className="rounded-xl px-3.5 py-2.5 flex items-center gap-2.5"
                    style={{
                      backgroundColor: 'var(--bg)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <span
                      className="inline-flex h-5 w-5 items-center justify-center rounded-md shrink-0"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-contrast)',
                      }}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span
                      className="text-xs sm:text-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {checkItem}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 05 · FAQ ("Dudas habituales · Lo que nos preguntan.") */}
        <section
          className="webs-faq-section py-16 sm:py-24"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="webs-faq-stagger lg:col-span-4 lg:sticky lg:top-28">
              <p
                className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-3"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {data.faq.eyebrow}
              </p>
              <h2
                className="section-heading text-2xl sm:text-4xl font-bold max-w-[16ch]"
                style={{ color: 'var(--text-primary)' }}
              >
                {data.faq.title}
              </h2>
            </div>

            <div data-scroll-focus="exit-only" className="lg:col-span-8 space-y-3">
              {data.faq.items.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                const panelId = `webs-faq-panel-${idx}`;
                const triggerId = `webs-faq-trigger-${idx}`;
                return (
                  <div
                    key={item.question}
                    className="webs-faq-stagger depth-card-lg rounded-[20px] transition-colors duration-200"
                    style={{
                      border: isOpen
                        ? '1px solid var(--border-strong)'
                        : '1px solid var(--border-hairline)',
                    }}
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIdx((prev) => (prev === idx ? null : idx))}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className="font-mono-tech text-xs font-bold shrink-0"
                          style={{
                            color: isOpen ? 'var(--accent-secondary)' : 'var(--text-muted)',
                          }}
                        >
                          {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </span>
                        <span
                          className="text-sm sm:text-base font-bold leading-snug"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.question}
                        </span>
                      </span>

                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        style={{
                          color: isOpen ? 'var(--accent-secondary)' : 'var(--text-muted)',
                        }}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                      style={{
                        gridTemplateRows: isOpen ? '1fr' : '0fr',
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <p
                          className="px-5 pb-5 sm:px-6 sm:pb-6 pl-12 sm:pl-14 text-sm leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECCIÓN 06 · FORMULARIO COMPACTO DE PROPUESTA WEB */}
        <section
          ref={formSectionRef}
          id="presupuesto-web"
          data-scroll-focus="exit-only"
          className="webs-form-section py-16 sm:py-22 scroll-mt-20"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="webs-form-stagger lg:col-span-5">
              <p
                className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-3"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {data.formEyebrow}
              </p>
              <h2
                className="section-heading text-2xl sm:text-4xl font-bold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {data.formTitle}
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed mb-6"
                style={{ color: 'var(--text-secondary)' }}
              >
                {data.formSubtitle}
              </p>

              <div
                className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono-tech"
                style={{ color: 'var(--text-secondary)' }}
              >
                <a
                  href={directEmailHref}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent-secondary)] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--accent-secondary)] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp ↗</span>
                </a>
              </div>
            </div>

            <div className="webs-form-stagger lg:col-span-7">
              <div className="depth-card-lg rounded-[26px] p-6 sm:p-9">
                {submitted ? (
                  <div className="py-4">
                    <div
                      className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-contrast)',
                      }}
                    >
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3
                      className="text-2xl font-bold tracking-tight mb-2"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {data.formSentTitle}
                    </h3>
                    <p
                      className="text-sm sm:text-base leading-relaxed mb-7"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {data.formSentSubtitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappFormHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-contrast)',
                        }}
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{formCopy.openWhatsappBtn}</span>
                      </a>
                      <a
                        href={mailtoFormHref}
                        className="depth-subsurface inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{formCopy.openMailBtn}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setNeed('');
                          setPrivacyAccepted(false);
                          setErrorMsg(null);
                        }}
                        className="depth-subsurface rounded-full px-5 py-3 text-sm font-medium cursor-pointer"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {formCopy.resetBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <input
                      type="checkbox"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      checked={Boolean(botcheck)}
                      onChange={(e) => setBotcheck(e.target.checked ? '1' : '')}
                      className="hidden"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="webs-name"
                          className="block text-xs font-semibold mb-2"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {data.formNameLabel}
                        </label>
                        <input
                          id="webs-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          placeholder={data.formNamePlaceholder}
                          className="w-full rounded-xl px-4 py-3 text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                          style={{
                            backgroundColor: 'var(--bg)',
                            boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.3)',
                            color: 'var(--text-primary)',
                          }}
                          autoComplete="name"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="webs-email"
                          className="block text-xs font-semibold mb-2"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {data.formEmailLabel}
                        </label>
                        <input
                          id="webs-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          placeholder={data.formEmailPlaceholder}
                          className="w-full rounded-xl px-4 py-3 text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                          style={{
                            backgroundColor: 'var(--bg)',
                            boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.3)',
                            color: 'var(--text-primary)',
                          }}
                          autoComplete="email"
                        />
                      </div>
                    </div>

                    <div>
                      <p
                        className="block text-xs font-semibold mb-2"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {data.formTypeLabel}
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {data.formTypes.map((typeOption) => {
                          const selected = selectedType === typeOption;
                          return (
                            <button
                              key={typeOption}
                              type="button"
                              onClick={() => setSelectedType(typeOption)}
                              aria-pressed={selected}
                              className="rounded-xl px-3 py-2.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
                              style={{
                                backgroundColor: selected
                                  ? 'var(--accent)'
                                  : 'var(--surface-elevated)',
                                color: selected ? 'var(--accent-contrast)' : 'var(--text-primary)',
                              }}
                            >
                              {typeOption}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="webs-need"
                        className="block text-xs font-semibold mb-2"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {data.formNeedLabel}
                      </label>
                      <textarea
                        id="webs-need"
                        rows={3}
                        value={need}
                        onChange={(e) => {
                          setNeed(e.target.value);
                          if (errorMsg) setErrorMsg(null);
                        }}
                        placeholder={data.formNeedPlaceholder}
                        className="w-full rounded-xl px-4 py-3 text-sm resize-y transition-shadow focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                        style={{
                          backgroundColor: 'var(--bg)',
                          boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.3)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </div>

                    <PrivacyCheckbox
                      lang={lang}
                      checked={privacyAccepted}
                      onChange={(checked) => {
                        setPrivacyAccepted(checked);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      id="webs-privacy-checkbox"
                    />

                    <FirstLayerRgpd lang={lang} />

                    {errorMsg && (
                      <p
                        role="alert"
                        className="rounded-lg px-3.5 py-2.5 text-xs font-semibold"
                        style={{
                          backgroundColor: '#FFEC66',
                          color: '#212121',
                        }}
                      >
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer disabled:opacity-65 disabled:cursor-wait"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-contrast)',
                        boxShadow: '0 14px 28px -10px rgba(102, 55, 133, 0.75)',
                      }}
                    >
                      <span>{submitting ? formCopy.sendingBtn : data.formSubmitBtn}</span>
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
