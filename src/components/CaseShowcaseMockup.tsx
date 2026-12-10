import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  FileText,
  Globe,
  Layers,
  LayoutGrid,
  Linkedin,
  Mail,
  Palette,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { Lang, Theme } from '../data/portfolioData';

interface CaseShowcaseMockupProps {
  variant: 'docpath' | 'zrsoc';
  lang?: Lang;
  theme?: Theme;
  reducedMotion?: boolean;
  mode?: 'hero' | 'slide';
}

interface DocpathLabels {
  fileLabel: string;
  steps: { id: string; label: string; tag: string }[];
  foundationsTitle: string;
  paletteTitle: string;
  typeTitle: string;
  spacingTitle: string;
  tokensTitle: string;
  tokensSync: string;
  componentsTitle: string;
  statesNote: string;
  alertTitle: string;
  alertBody: string;
  platformTitle: string;
  platformSubtitle: string;
  platformCta: string;
  platformRows: [string, string, string];
  platformStatuses: [string, string, string];
}

const DOCPATH_COPY: Record<Lang, DocpathLabels> = {
  es: {
    fileLabel: 'saas-design-system.fig · Suite CCM/CLM',
    steps: [
      { id: 'foundations', label: '01 Foundations', tag: 'ESCALA Y COLOR' },
      { id: 'tokens', label: '02 Tokens', tag: 'VARIABLES FIGMA' },
      { id: 'components', label: '03 Componentes', tag: 'LIBRERÍA UI' },
      { id: 'platform', label: '04 Plataforma', tag: 'SISTEMA EN USO' },
    ],
    foundationsTitle: 'Foundations · Base cromática, tipografía y retícula 8pt',
    paletteTitle: 'Color & Contraste AA',
    typeTitle: 'Escala Tipográfica',
    spacingTitle: 'Espaciado 8pt',
    tokensTitle: 'Design Tokens semánticos sincronizados con frontend',
    tokensSync: 'Figma ↔ CSS Vars',
    componentsTitle: 'Componentes modulares y estados interactivos',
    statesNote: 'Default · Hover · Focus · Disabled',
    alertTitle: 'Validación de flujo',
    alertBody: 'Confirmar envío de lote documental al entorno de firma.',
    platformTitle: 'Panel de Gestión Documental',
    platformSubtitle: 'Flujo unificado con tokens y componentes del sistema',
    platformCta: 'Nuevo envío',
    platformRows: ['Contrato Marco B2B', 'Anexo Fiscal LATAM', 'Acuerdo SLA Enterprise'],
    platformStatuses: ['Firmado', 'En revisión', 'Aprobado'],
  },
  en: {
    fileLabel: 'saas-design-system.fig · CCM/CLM Suite',
    steps: [
      { id: 'foundations', label: '01 Foundations', tag: 'COLOR & SCALE' },
      { id: 'tokens', label: '02 Tokens', tag: 'FIGMA VARIABLES' },
      { id: 'components', label: '03 Components', tag: 'UI LIBRARY' },
      { id: 'platform', label: '04 Platform', tag: 'LIVE SYSTEM' },
    ],
    foundationsTitle: 'Foundations · Color system, type scale & 8pt rhythm',
    paletteTitle: 'Color & AA Contrast',
    typeTitle: 'Type Hierarchy',
    spacingTitle: '8pt Spacing',
    tokensTitle: 'Semantic design tokens synced with frontend code',
    tokensSync: 'Figma ↔ CSS Vars',
    componentsTitle: 'Modular UI components & interactive states',
    statesNote: 'Default · Hover · Focus · Disabled',
    alertTitle: 'Workflow check',
    alertBody: 'Confirm document batch dispatch to signing environment.',
    platformTitle: 'Document Workspace',
    platformSubtitle: 'Unified B2B SaaS interface built from system tokens',
    platformCta: 'New batch',
    platformRows: ['Enterprise MSA Contract', 'LATAM Tax Annex', 'SLA Renewal Pack'],
    platformStatuses: ['Signed', 'In review', 'Approved'],
  },
  ca: {
    fileLabel: 'saas-design-system.fig · Suite CCM/CLM',
    steps: [
      { id: 'foundations', label: '01 Foundations', tag: 'ESCALA I COLOR' },
      { id: 'tokens', label: '02 Tokens', tag: 'VARIABLES FIGMA' },
      { id: 'components', label: '03 Components', tag: 'LLIBRERIA UI' },
      { id: 'platform', label: '04 Plataforma', tag: 'SISTEMA EN ÚS' },
    ],
    foundationsTitle: 'Foundations · Base cromàtica, tipografia i retícula 8pt',
    paletteTitle: 'Color i Contrast AA',
    typeTitle: 'Escala Tipogràfica',
    spacingTitle: 'Espaiat 8pt',
    tokensTitle: 'Design Tokens semàntics sincronitzats amb frontend',
    tokensSync: 'Figma ↔ CSS Vars',
    componentsTitle: 'Components modulars i estats interactius',
    statesNote: 'Default · Hover · Focus · Disabled',
    alertTitle: 'Validació de flux',
    alertBody: 'Confirmar enviament del lot documental a l’entorn de signatura.',
    platformTitle: 'Tauler de Gestió Documental',
    platformSubtitle: 'Flux unificat amb tokens i components del sistema',
    platformCta: 'Nou enviament',
    platformRows: ['Contracte Marc B2B', 'Annex Fiscal LATAM', 'Acord SLA Enterprise'],
    platformStatuses: ['Signat', 'En revisió', 'Aprovat'],
  },
};

interface ZrsocLabels {
  brandTitle: string;
  formats: { id: string; label: string; tag: string }[];
  webHeadline: string;
  webSub: string;
  webCta: string;
  linkedinRole: string;
  linkedinHeadline: string;
  linkedinSlideTag: string;
  linkedinSlideTitle: string;
  emailSubject: string;
  emailPreview: string;
  emailCta: string;
  bookTitle: string;
  bookSubtitle: string;
  bookChapter: string;
  bookExcerpt: string;
  flyerTag: string;
  flyerTitle: string;
  flyerDetails: string;
  dnaLabel: string;
}

const ZRSOC_COPY: Record<Lang, ZrsocLabels> = {
  es: {
    brandTitle: 'Sistema de Marca Multiformato · ZRSOC',
    formats: [
      { id: 'website', label: 'Website', tag: 'DESKTOP + MÓVIL' },
      { id: 'linkedin', label: 'LinkedIn', tag: 'PERFIL + CARRUSEL' },
      { id: 'email', label: 'Emails', tag: 'NEWSLETTER EDITORIAL' },
      { id: 'book', label: 'Libros', tag: 'PORTADA + MAQUETACIÓN' },
      { id: 'flyer', label: 'Flyers', tag: 'PRINT + EVENTOS' },
    ],
    webHeadline: 'La transformación empieza cuando observas quién eres.',
    webSub: 'Formación inmersiva en liderazgo consciente y presencia.',
    webCta: 'Explorar programa',
    linkedinRole: 'Zulma Reyo School of Consciousness',
    linkedinHeadline: 'Identidad editorial adaptada a perfil corporativo y publicaciones',
    linkedinSlideTag: 'CARRUSEL 1:1 · 01 / 06',
    linkedinSlideTitle: 'Presencia, claridad y propósito en cada decisión.',
    emailSubject: 'Asunto: Nueva cohorte · Inner Alchemy 2026',
    emailPreview:
      'Una guía pausada para alinear liderazgo interior, criterio y acción cotidiana.',
    emailCta: 'Leer dossier completo',
    bookTitle: 'Alquimia Interior',
    bookSubtitle: 'Edición Editorial · Tapa Dura',
    bookChapter: 'CAPÍTULO II · PRESENCIA',
    bookExcerpt:
      'La disciplina no restringe la intuición: le da una estructura donde sostenerse en el tiempo.',
    flyerTag: 'RETIRO & JORNADA · PRINT A5',
    flyerTitle: 'Encuentro Presencial de Liderazgo Consciente',
    flyerDetails: 'Palma de Mallorca · Plazas limitadas · Dossier impreso + digital',
    dnaLabel: 'ADN visual compartido',
  },
  en: {
    brandTitle: 'Multi-Channel Brand System · ZRSOC',
    formats: [
      { id: 'website', label: 'Website', tag: 'DESKTOP + MOBILE' },
      { id: 'linkedin', label: 'LinkedIn', tag: 'PROFILE + CAROUSEL' },
      { id: 'email', label: 'Emails', tag: 'EDITORIAL NEWSLETTER' },
      { id: 'book', label: 'Books', tag: 'COVER + SPREAD' },
      { id: 'flyer', label: 'Flyers', tag: 'PRINT + EVENTS' },
    ],
    webHeadline: 'Transformation begins when you discover who you truly are.',
    webSub: 'Immersive training in conscious leadership and presence.',
    webCta: 'Explore program',
    linkedinRole: 'Zulma Reyo School of Consciousness',
    linkedinHeadline: 'Editorial identity adapted to executive profile & carousel posts',
    linkedinSlideTag: 'CAROUSEL 1:1 · 01 / 06',
    linkedinSlideTitle: 'Presence, clarity, and purpose in every decision.',
    emailSubject: 'Subject: New Cohort · Inner Alchemy 2026',
    emailPreview:
      'A calm editorial dispatch on aligning inner leadership, discernment, and daily action.',
    emailCta: 'Read full syllabus',
    bookTitle: 'Inner Alchemy',
    bookSubtitle: 'Hardcover Edition · Print System',
    bookChapter: 'CHAPTER II · PRESENCE',
    bookExcerpt:
      'Discipline does not restrict intuition—it gives clarity a structure built to endure.',
    flyerTag: 'RETREAT & WORKSHOP · A5 PRINT',
    flyerTitle: 'Conscious Leadership Live Intensive',
    flyerDetails: 'Palma de Mallorca · Limited seats · Print & digital kit',
    dnaLabel: 'Shared visual DNA',
  },
  ca: {
    brandTitle: 'Sistema de Marca Multiformat · ZRSOC',
    formats: [
      { id: 'website', label: 'Website', tag: 'ESCRIPTORI + MÒBIL' },
      { id: 'linkedin', label: 'LinkedIn', tag: 'PERFIL + CARRUSEL' },
      { id: 'email', label: 'Emails', tag: 'NEWSLETTER EDITORIAL' },
      { id: 'book', label: 'Llibres', tag: 'PORTADA + MAQUETACIÓ' },
      { id: 'flyer', label: 'Flyers', tag: 'PRINT + ESDEVENIMENTS' },
    ],
    webHeadline: 'La transformació comença quan observes qui eres en realitat.',
    webSub: 'Formació immersiva en lideratge conscient i presència.',
    webCta: 'Explorar programa',
    linkedinRole: 'Zulma Reyo School of Consciousness',
    linkedinHeadline: 'Identitat editorial adaptada a perfil corporatiu i publicacions',
    linkedinSlideTag: 'CARRUSEL 1:1 · 01 / 06',
    linkedinSlideTitle: 'Presència, claredat i propòsit en cada decisió.',
    emailSubject: 'Assumpte: Nova cohort · Inner Alchemy 2026',
    emailPreview:
      'Una guia pausada per alinear lideratge interior, criteri i acció quotidiana.',
    emailCta: 'Llegir dossier complet',
    bookTitle: 'Alquímia Interior',
    bookSubtitle: 'Edició Editorial · Tapa Dura',
    bookChapter: 'CAPÍTOL II · PRESÈNCIA',
    bookExcerpt:
      'La disciplina no restringeix la intuïció: li dona una estructura on sostindre’s en el temps.',
    flyerTag: 'RETIR & JORNADA · PRINT A5',
    flyerTitle: 'Trobada Presencial de Lideratge Conscient',
    flyerDetails: 'Palma de Mallorca · Places limitades · Dossier imprès + digital',
    dnaLabel: 'ADN visual compartit',
  },
};

export function CaseShowcaseMockup({
  variant,
  lang = 'es',
  theme = 'dark',
  reducedMotion = false,
  mode = 'hero',
}: CaseShowcaseMockupProps) {
  const [docStep, setDocStep] = useState(0);
  const [zrsocStep, setZrsocStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const lastManualAtRef = useRef(0);

  const isDocpath = variant === 'docpath';
  const docCopy = DOCPATH_COPY[lang];
  const zrsocCopy = ZRSOC_COPY[lang];
  const isDarkTheme = theme === 'dark';

  // Auto-loop smoothly across steps / formats when not hovered
  useEffect(() => {
    if (reducedMotion || paused) return;
    const total = isDocpath ? docCopy.steps.length : zrsocCopy.formats.length;
    const cooldownLeft = Math.max(0, 4800 - (Date.now() - lastManualAtRef.current));
    const delay = Math.max(2800, cooldownLeft);

    const timer = window.setTimeout(() => {
      if (isDocpath) {
        setDocStep((prev) => (prev + 1) % total);
      } else {
        setZrsocStep((prev) => (prev + 1) % total);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    reducedMotion,
    paused,
    isDocpath,
    docStep,
    zrsocStep,
    docCopy.steps.length,
    zrsocCopy.formats.length,
  ]);

  if (isDocpath) {
    const activeMeta = docCopy.steps[docStep] ?? docCopy.steps[0];
    return (
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="w-full select-none"
      >
        {/* MacBook Pro Lid + Screen */}
        <div
          className="relative rounded-t-[20px] p-2.5 sm:p-3.5"
          style={{
            backgroundColor: '#131218',
            boxShadow:
              '0 28px 62px -18px rgba(0, 0, 0, 0.82), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
          }}
        >
          {/* MacBook Camera Notch */}
          <div className="mb-2 flex items-center justify-center" aria-hidden="true">
            <div className="flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3A3844]" />
              <span className="h-1 w-1 rounded-full bg-[#8652A8]/80" />
            </div>
          </div>

          {/* MacBook Display Viewport */}
          <div
            className="rounded-[12px] overflow-hidden border border-white/10"
            style={{ backgroundColor: '#181A24' }}
          >
            {/* App Top Bar + Interactive Design System Step Tabs */}
            <div className="px-3 py-2.5 bg-[#12131B] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
                  <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
                  <span className="h-2 w-2 rounded-full bg-[#28C840]" />
                </div>
                <span className="font-mono-tech text-[10px] text-white/60 truncate">
                  {docCopy.fileLabel}
                </span>
              </div>

              <span className="font-mono-tech text-[9px] tracking-[0.1em] text-[#FFEC66] shrink-0">
                {activeMeta.tag}
              </span>
            </div>

            {/* Step Tabs Bar */}
            <div
              role="tablist"
              aria-label="Design System Steps"
              className="px-3 py-2 bg-[#151620] border-b border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-1"
            >
              {docCopy.steps.map((step, idx) => {
                const active = docStep === idx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={(e) => {
                      e.stopPropagation();
                      lastManualAtRef.current = Date.now();
                      setDocStep(idx);
                    }}
                    className="rounded-md px-2 py-1.5 font-mono-tech text-[10px] font-semibold transition-all duration-200 cursor-pointer truncate text-center"
                    style={{
                      backgroundColor: active ? '#8652A8' : 'rgba(255,255,255,0.04)',
                      color: active ? '#FFFFFF' : 'rgba(255,255,255,0.65)',
                      boxShadow: active ? 'inset 0 -2px 0 #FFEC66' : 'none',
                    }}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>

            {/* Step Canvas */}
            <div
              key={docStep}
              className={`p-4 sm:p-5 flex flex-col justify-between animate-prototype-enter ${
                mode === 'slide' ? 'min-h-[230px] sm:min-h-[250px]' : 'min-h-[265px]'
              }`}
            >
              {/* STEP 01 · FOUNDATIONS */}
              {docStep === 0 && (
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Palette className="h-3.5 w-3.5 text-[#FFEC66]" aria-hidden="true" />
                      <span>{docCopy.foundationsTitle}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {/* Color Scale Card */}
                    <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                      <p className="font-mono-tech text-[9px] text-white/55 mb-2">
                        {docCopy.paletteTitle}
                      </p>
                      <div className="grid grid-cols-5 gap-1.5 mb-2">
                        {['#1B2452', '#26378A', '#4759B8', '#8EA2F2', '#EEF2FF'].map(
                          (hex, i) => (
                            <div key={hex} className="space-y-1">
                              <div
                                className="h-7 rounded-md border border-white/10"
                                style={{ backgroundColor: hex }}
                              />
                              <span className="block font-mono-tech text-[8px] text-white/55 text-center">
                                {(i + 1) * 100}
                              </span>
                            </div>
                          )
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="rounded bg-[#22C55E]/20 text-[#86EFAC] font-mono-tech text-[8px] px-1.5 py-0.5">
                          AAA 7.4:1
                        </span>
                        <span className="rounded bg-[#FFEC66]/15 text-[#FFEC66] font-mono-tech text-[8px] px-1.5 py-0.5">
                          Surface Dark/Light
                        </span>
                      </div>
                    </div>

                    {/* Typography + 8pt Spacing Card */}
                    <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex flex-col justify-between">
                      <div>
                        <p className="font-mono-tech text-[9px] text-white/55 mb-1.5">
                          {docCopy.typeTitle}
                        </p>
                        <div className="space-y-1">
                          <div className="flex items-baseline justify-between">
                            <span className="text-sm font-extrabold text-white">H1 Display</span>
                            <span className="font-mono-tech text-[9px] text-[#FFEC66]">
                              32 / 40
                            </span>
                          </div>
                          <div className="flex items-baseline justify-between">
                            <span className="text-xs font-semibold text-white/80">
                              Body / Label
                            </span>
                            <span className="font-mono-tech text-[9px] text-white/55">14 / 20</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2.5 mt-2 border-t border-white/10">
                        <p className="font-mono-tech text-[9px] text-white/55 mb-1">
                          {docCopy.spacingTitle}
                        </p>
                        <div className="flex items-end gap-1.5">
                          {[
                            { w: 'w-2', lbl: '8' },
                            { w: 'w-4', lbl: '16' },
                            { w: 'w-6', lbl: '24' },
                            { w: 'w-8', lbl: '32' },
                          ].map((sp) => (
                            <div key={sp.lbl} className="flex flex-col items-center gap-0.5">
                              <span className={`h-2 ${sp.w} rounded-xs bg-[#8652A8]`} />
                              <span className="font-mono-tech text-[8px] text-white/55">
                                {sp.lbl}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 02 · DESIGN TOKENS */}
              {docStep === 1 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Terminal className="h-3.5 w-3.5 text-[#FFEC66]" aria-hidden="true" />
                      <span>{docCopy.tokensTitle}</span>
                    </p>
                    <span className="rounded-md bg-[#8652A8]/35 border border-[#8652A8]/60 px-2 py-0.5 font-mono-tech text-[9px] text-white">
                      {docCopy.tokensSync}
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#11121A] border border-white/10 divide-y divide-white/10 font-mono-tech text-[10px]">
                    {[
                      {
                        token: '--color-action-primary',
                        val: '#26378A',
                        swatch: '#26378A',
                        alias: 'brand.600',
                      },
                      {
                        token: '--color-accent-focus',
                        val: '#FFEC66',
                        swatch: '#FFEC66',
                        alias: 'highlight.400',
                      },
                      {
                        token: '--surface-card-bg',
                        val: '#FFFFFF / #1C1E2B',
                        swatch: '#8652A8',
                        alias: 'surface.100',
                      },
                      {
                        token: '--radius-control',
                        val: '8px · 0.5rem',
                        swatch: null,
                        alias: 'radius.md',
                      },
                    ].map((row) => (
                      <div
                        key={row.token}
                        className="px-3 py-2 flex items-center justify-between gap-2"
                      >
                        <span className="text-[#9DB2FF] truncate">{row.token}</span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="hidden sm:inline text-white/40">{row.alias}</span>
                          {row.swatch && (
                            <span
                              className="h-3 w-3 rounded-xs border border-white/20"
                              style={{ backgroundColor: row.swatch }}
                            />
                          )}
                          <span className="text-white/85">{row.val}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 03 · COMPONENTS (NO LOGOS) */}
              {docStep === 2 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-[#FFEC66]" aria-hidden="true" />
                      <span>{docCopy.componentsTitle}</span>
                    </p>
                    <span className="font-mono-tech text-[9px] text-white/55">
                      {docCopy.statesNote}
                    </span>
                  </div>

                  {/* Button Variants Matrix */}
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 grid grid-cols-4 gap-2">
                    <span className="rounded-lg py-1.5 px-2 text-center text-[10px] font-bold bg-[#26378A] text-white">
                      Primary
                    </span>
                    <span className="rounded-lg py-1.5 px-2 text-center text-[10px] font-bold bg-[#384BB0] text-white shadow-[0_6px_16px_-4px_rgba(71,89,184,0.7)]">
                      Hover
                    </span>
                    <span className="rounded-lg py-1.5 px-2 text-center text-[10px] font-bold bg-[#26378A] text-white ring-2 ring-[#FFEC66]">
                      Focus
                    </span>
                    <span className="rounded-lg py-1.5 px-2 text-center text-[10px] font-semibold bg-white/[0.06] text-white/35">
                      Disabled
                    </span>
                  </div>

                  {/* Stepper Navigation + Confirmation Modal */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                    <div className="sm:col-span-7 rounded-xl bg-white/[0.04] border border-white/10 p-3 flex flex-col justify-between">
                      <p className="font-mono-tech text-[9px] text-[#FFEC66] mb-1.5">
                        {docCopy.alertTitle}
                      </p>
                      <p className="text-[11px] leading-snug text-white/80 mb-2.5">
                        {docCopy.alertBody}
                      </p>
                      <div className="flex items-center justify-end gap-1.5">
                        <span className="rounded-md px-2.5 py-1 text-[10px] bg-white/10 text-white/75">
                          Cancel
                        </span>
                        <span className="rounded-md px-2.5 py-1 text-[10px] font-bold bg-[#FFEC66] text-[#212121]">
                          Confirm
                        </span>
                      </div>
                    </div>

                    <div className="sm:col-span-5 rounded-xl bg-white/[0.04] border border-white/10 p-3 space-y-1.5">
                      {['01 Users', '02 Styles', '03 Roles'].map((tab, idx) => (
                        <div
                          key={tab}
                          className="flex items-center justify-between rounded-md px-2 py-1 text-[10px] font-mono-tech"
                          style={{
                            backgroundColor:
                              idx === 0 ? 'rgba(134, 82, 168, 0.35)' : 'transparent',
                            color: idx === 0 ? '#FFEC66' : 'rgba(255,255,255,0.6)',
                          }}
                        >
                          <span>{tab}</span>
                          {idx === 0 && (
                            <span className="rounded bg-white/15 px-1 text-[8px] text-white">
                              5
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 04 · PLATFORM UI (ASSEMBLED SAAS WORKSPACE, NO LOGOS) */}
              {docStep === 3 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-white">{docCopy.platformTitle}</p>
                      <p className="text-[10px] text-white/55">{docCopy.platformSubtitle}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[10px] font-bold bg-[#FFEC66] text-[#212121]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>{docCopy.platformCta}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-2.5">
                    {/* Sidebar */}
                    <div className="col-span-4 rounded-xl bg-[#12131B] border border-white/10 p-2.5 space-y-1.5">
                      {[LayoutGrid, FileText, Layers].map((Icon, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[10px]"
                          style={{
                            backgroundColor:
                              sIdx === 1 ? 'rgba(134, 82, 168, 0.36)' : 'transparent',
                            color: sIdx === 1 ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
                          }}
                        >
                          <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span className="truncate font-mono-tech">
                            {sIdx === 0 ? 'Suite' : sIdx === 1 ? 'Flows' : 'Tokens'}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Workflow Rows */}
                    <div className="col-span-8 rounded-xl bg-white/[0.04] border border-white/10 divide-y divide-white/10">
                      {docCopy.platformRows.map((rowName, rIdx) => (
                        <div
                          key={rowName}
                          className="px-2.5 py-2 flex items-center justify-between gap-2 text-[10px]"
                        >
                          <span className="text-white/85 truncate font-medium">{rowName}</span>
                          <span
                            className="rounded px-1.5 py-0.5 font-mono-tech text-[9px] shrink-0"
                            style={{
                              backgroundColor:
                                rIdx === 0
                                  ? 'rgba(34, 197, 94, 0.16)'
                                  : rIdx === 1
                                    ? 'rgba(255, 236, 102, 0.16)'
                                    : 'rgba(134, 82, 168, 0.3)',
                              color:
                                rIdx === 0 ? '#86EFAC' : rIdx === 1 ? '#FFEC66' : '#E9D5FF',
                            }}
                          >
                            {docCopy.platformStatuses[rIdx]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Progress Strip */}
              <div className="pt-3 mt-3 border-t border-white/10 grid grid-cols-4 gap-1.5">
                {docCopy.steps.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      lastManualAtRef.current = Date.now();
                      setDocStep(idx);
                    }}
                    className="h-1 rounded-full transition-all duration-300 cursor-pointer"
                    aria-label={st.label}
                    style={{
                      backgroundColor:
                        idx <= docStep ? '#FFEC66' : 'rgba(255, 255, 255, 0.14)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* MacBook Aluminum Unibody Base Lip */}
        <div
          aria-hidden="true"
          className="relative mx-auto h-3.5 sm:h-4 w-[104%] -ml-[2%] rounded-b-[14px] flex items-center justify-center"
          style={{
            background: 'linear-gradient(180deg, #43404B 0%, #2B2832 55%, #19181D 100%)',
            boxShadow: '0 20px 40px -12px rgba(0, 0, 0, 0.8)',
          }}
        >
          <span className="h-1 w-16 rounded-b-md bg-black/45" />
        </div>
      </div>
    );
  }

  // ZRSOC MULTI-PROFILE & MULTI-SCREEN BRANDING SUITE
  const activeFormat = zrsocCopy.formats[zrsocStep] ?? zrsocCopy.formats[0];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="w-full select-none"
    >
      <div
        className={`rounded-2xl overflow-hidden border ${
          isDarkTheme ? 'border-white/10' : 'border-black/10'
        }`}
        style={{
          backgroundColor: '#131823',
          boxShadow: '0 30px 70px -18px rgba(0, 0, 0, 0.8)',
        }}
      >
        {/* Top Branding Format Switcher */}
        <div className="px-3.5 py-2.5 bg-[#0E131D] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[10px] text-white/75 truncate">
            {zrsocCopy.brandTitle}
          </span>
          <span className="font-mono-tech text-[9px] tracking-[0.12em] text-[#F4D58D] shrink-0">
            {activeFormat.tag}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Branding Mockups"
          className="px-3 py-2 bg-[#111622] border-b border-white/10 grid grid-cols-5 gap-1"
        >
          {zrsocCopy.formats.map((fmt, idx) => {
            const active = zrsocStep === idx;
            const Icon =
              idx === 0
                ? Globe
                : idx === 1
                  ? Linkedin
                  : idx === 2
                    ? Mail
                    : idx === 3
                      ? BookOpen
                      : FileText;
            return (
              <button
                key={fmt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={(e) => {
                  e.stopPropagation();
                  lastManualAtRef.current = Date.now();
                  setZrsocStep(idx);
                }}
                className="inline-flex items-center justify-center gap-1 rounded-md px-1.5 py-1.5 font-mono-tech text-[10px] font-semibold transition-all duration-200 cursor-pointer truncate"
                style={{
                  backgroundColor: active ? '#1F4B82' : 'rgba(255,255,255,0.04)',
                  color: active ? '#F4D58D' : 'rgba(255,255,255,0.65)',
                }}
              >
                <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline truncate">{fmt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Visual Stage per Brand Profile / Screen */}
        <div
          key={zrsocStep}
          className={`p-4 sm:p-5 relative overflow-hidden animate-prototype-enter ${
            mode === 'slide' ? 'min-h-[245px] sm:min-h-[260px]' : 'min-h-[285px]'
          }`}
          style={{
            background:
              'radial-gradient(circle at 80% 18%, rgba(43, 108, 176, 0.28), transparent 56%), radial-gradient(circle at 18% 85%, rgba(244, 213, 141, 0.14), transparent 52%), #141A26',
          }}
        >
          {/* 01 · WEBSITE (DESKTOP + RESPONSIVE MOBILE ADAPTATION) */}
          {zrsocStep === 0 && (
            <div className="grid grid-cols-12 gap-3 items-end">
              {/* Desktop Browser Mockup */}
              <div className="col-span-8 rounded-xl overflow-hidden border border-white/15 bg-[#102A4C] shadow-2xl">
                <div className="px-2.5 py-1.5 bg-[#0B1D36] flex items-center justify-between border-b border-white/10">
                  <div className="flex gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                  </div>
                  <span className="font-mono-tech text-[8px] text-[#F4D58D]">
                    zrsoc.org
                  </span>
                </div>
                <div
                  className="p-3.5 space-y-2.5"
                  style={{
                    background: 'linear-gradient(180deg, #164479 0%, #245C96 65%, #D8E4EE 100%)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#F4D58D]/70 bg-[#0E2B4F] text-[8px] font-bold text-[#F4D58D]">
                      ZR
                    </span>
                    <span className="font-mono-tech text-[8px] text-white/75">
                      PROGRAM · RETREATS
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold leading-snug text-white max-w-[24ch]">
                    {zrsocCopy.webHeadline}
                  </h3>
                  <p className="text-[10px] leading-snug text-white/80 max-w-[30ch]">
                    {zrsocCopy.webSub}
                  </p>
                  <span className="inline-block rounded-md px-2.5 py-1 text-[9px] font-bold bg-[#F4D58D] text-[#132238]">
                    {zrsocCopy.webCta} →
                  </span>
                </div>
              </div>

              {/* Adaptive Mobile Screen */}
              <div className="col-span-4 rounded-[18px] border-[2px] border-white/20 bg-[#0E1E36] p-2.5 shadow-2xl space-y-2">
                <div className="mx-auto h-1 w-7 rounded-full bg-white/25" aria-hidden="true" />
                <div className="rounded-lg bg-[#FAF8F4] p-2.5 text-[#132238] space-y-1.5">
                  <span className="block font-mono-tech text-[7px] font-bold text-[#245C96]">
                    MOBILE UI
                  </span>
                  <div className="h-1.5 w-4/5 rounded bg-[#132238]" />
                  <div className="h-1 w-full rounded bg-[#132238]/35" />
                  <div className="h-4 w-full rounded bg-[#1D4E89]" />
                </div>
                <div className="rounded-lg bg-white/[0.08] p-2 space-y-1">
                  <div className="h-1 w-2/3 rounded bg-[#F4D58D]" />
                  <div className="h-1 w-full rounded bg-white/30" />
                </div>
              </div>
            </div>
          )}

          {/* 02 · LINKEDIN (PROFILE BANNER + CAROUSEL POST) */}
          {zrsocStep === 1 && (
            <div className="grid grid-cols-12 gap-3 items-stretch">
              {/* LinkedIn Profile Card */}
              <div className="col-span-7 rounded-xl overflow-hidden bg-[#FAF8F4] text-[#142338] shadow-xl flex flex-col">
                <div
                  className="h-16 px-3 py-2 flex items-end justify-between"
                  style={{
                    background: 'linear-gradient(120deg, #102B4F 0%, #245C96 65%, #3B79B8 100%)',
                  }}
                >
                  <span className="font-mono-tech text-[8px] tracking-widest text-[#F4D58D]">
                    LINKEDIN BANNER
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#F4D58D]" />
                </div>
                <div className="px-3 pb-3 -mt-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="h-9 w-9 rounded-full border-2 border-[#FAF8F4] bg-[#133457] flex items-center justify-center text-[10px] font-bold text-[#F4D58D] shadow">
                      ZR
                    </div>
                    <p className="mt-1.5 text-[11px] font-extrabold leading-tight">
                      {zrsocCopy.linkedinRole}
                    </p>
                    <p className="mt-1 text-[9px] leading-snug text-[#46576E]">
                      {zrsocCopy.linkedinHeadline}
                    </p>
                  </div>
                  <div className="mt-2.5 flex gap-1.5">
                    <span className="rounded-full bg-[#1D4E89] px-2.5 py-0.5 text-[8px] font-bold text-white">
                      Follow
                    </span>
                    <span className="rounded-full border border-[#1D4E89]/30 px-2.5 py-0.5 text-[8px] font-semibold text-[#1D4E89]">
                      Website ↗
                    </span>
                  </div>
                </div>
              </div>

              {/* LinkedIn 1:1 Editorial Carousel Slide */}
              <div className="col-span-5 rounded-xl bg-[#102B4F] border border-[#F4D58D]/40 p-3 flex flex-col justify-between shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[8px] text-[#F4D58D]">
                    {zrsocCopy.linkedinSlideTag}
                  </span>
                </div>
                <p className="text-xs font-bold leading-snug text-white my-2">
                  “{zrsocCopy.linkedinSlideTitle}”
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-white/15">
                  <span className="h-1.5 w-8 rounded-full bg-[#F4D58D]" />
                  <span className="font-mono-tech text-[8px] text-white/60">@zrsoc</span>
                </div>
              </div>
            </div>
          )}

          {/* 03 · EMAILS & NEWSLETTER EDITORIAL */}
          {zrsocStep === 2 && (
            <div className="rounded-xl overflow-hidden bg-[#FAF8F4] text-[#142338] shadow-2xl border border-white/15">
              <div className="px-3 py-2 bg-[#ECE7DC] border-b border-[#142338]/10 flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[9px] font-semibold text-[#142338] truncate">
                  {zrsocCopy.emailSubject}
                </span>
                <span className="font-mono-tech text-[8px] text-[#245C96] shrink-0">
                  NEWSLETTER
                </span>
              </div>
              <div className="p-3.5 grid grid-cols-12 gap-3 items-center">
                <div className="col-span-8 space-y-2">
                  <span className="inline-block font-mono-tech text-[8px] tracking-[0.14em] text-[#245C96] font-bold">
                    INNER ALCHEMY · DISPATCH
                  </span>
                  <p className="text-xs font-bold leading-snug text-[#102B4F]">
                    {zrsocCopy.webHeadline}
                  </p>
                  <p className="text-[10px] leading-relaxed text-[#46576E]">
                    {zrsocCopy.emailPreview}
                  </p>
                  <span className="inline-block rounded-md bg-[#1D4E89] px-3 py-1 text-[9px] font-bold text-[#F4D58D]">
                    {zrsocCopy.emailCta} →
                  </span>
                </div>
                <div className="col-span-4 rounded-lg bg-[#102B4F] p-2.5 text-center space-y-1.5">
                  <div className="mx-auto h-8 w-8 rounded-full border border-[#F4D58D]/70 flex items-center justify-center text-[9px] font-bold text-[#F4D58D]">
                    ZR
                  </div>
                  <div className="h-1 w-10 mx-auto rounded bg-white/30" />
                  <div className="h-1 w-8 mx-auto rounded bg-[#F4D58D]/70" />
                </div>
              </div>
            </div>
          )}

          {/* 04 · DISEÑO DE LIBROS (HARDCOVER + EDITORIAL SPREAD) */}
          {zrsocStep === 3 && (
            <div className="grid grid-cols-12 gap-3 items-center">
              {/* 3D Hardcover Book */}
              <div className="col-span-5 flex justify-center">
                <div
                  className="w-full max-w-[140px] aspect-[3/4] rounded-r-xl rounded-l-[4px] p-3 flex flex-col justify-between relative shadow-2xl"
                  style={{
                    background: 'linear-gradient(145deg, #163E6E 0%, #0D2340 100%)',
                    boxShadow:
                      '-6px 14px 28px rgba(0,0,0,0.65), inset 6px 0 12px rgba(255,255,255,0.12)',
                    borderLeft: '4px solid #F4D58D',
                  }}
                >
                  <span className="font-mono-tech text-[7px] tracking-widest text-[#F4D58D]">
                    ZRSOC PRESS
                  </span>
                  <div className="my-auto text-center space-y-1.5">
                    <div className="mx-auto h-7 w-7 rounded-full border border-[#F4D58D]/80 flex items-center justify-center text-[9px] font-bold text-[#F4D58D]">
                      ZR
                    </div>
                    <p className="text-xs font-extrabold leading-tight text-white">
                      {zrsocCopy.bookTitle}
                    </p>
                  </div>
                  <p className="font-mono-tech text-[7px] text-white/65 text-center">
                    {zrsocCopy.bookSubtitle}
                  </p>
                </div>
              </div>

              {/* Open 2-Page Book Spread */}
              <div className="col-span-7 rounded-xl bg-[#FAF8F4] text-[#142338] p-3 shadow-2xl grid grid-cols-2 gap-3 relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-2 left-1/2 w-[1px] bg-[#142338]/15"
                />
                <div className="space-y-2 pr-1">
                  <span className="block font-mono-tech text-[7px] font-bold text-[#245C96]">
                    {zrsocCopy.bookChapter}
                  </span>
                  <p className="text-[10px] font-bold leading-snug text-[#102B4F]">
                    “{zrsocCopy.bookExcerpt}”
                  </p>
                </div>
                <div className="space-y-1.5 pl-1">
                  <div className="h-1.5 w-full rounded bg-[#142338]/20" />
                  <div className="h-1.5 w-5/6 rounded bg-[#142338]/20" />
                  <div className="h-1.5 w-full rounded bg-[#142338]/15" />
                  <div className="h-1.5 w-3/4 rounded bg-[#142338]/15" />
                  <div className="mt-2 h-8 rounded bg-[#1D4E89]/12 border border-[#1D4E89]/25" />
                </div>
              </div>
            </div>
          )}

          {/* 05 · FLYERS & CARTELERÍA PRINT */}
          {zrsocStep === 4 && (
            <div className="grid grid-cols-12 gap-3 items-center">
              {/* Primary A5 Flyer */}
              <div
                className="col-span-7 rounded-xl p-3.5 text-white shadow-2xl border border-[#F4D58D]/35 space-y-2.5"
                style={{
                  background: 'linear-gradient(155deg, #133457 0%, #1F518A 55%, #0D1E34 100%)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#F4D58D] px-2 py-0.5 font-mono-tech text-[8px] font-bold text-[#10233B]">
                    {zrsocCopy.flyerTag}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#F4D58D]" />
                </div>
                <h3 className="text-sm font-extrabold leading-tight">{zrsocCopy.flyerTitle}</h3>
                <p className="text-[10px] text-white/80 leading-snug">
                  {zrsocCopy.flyerDetails}
                </p>
                <div className="pt-2 border-t border-white/15 flex items-center justify-between font-mono-tech text-[8px] text-[#F4D58D]">
                  <span>zrsoc.org/retreat</span>
                  <span>A5 · CMYK 300dpi</span>
                </div>
              </div>

              {/* Companion DL / Pocket Program Card */}
              <div className="col-span-5 rounded-xl bg-[#FAF8F4] text-[#142338] p-3 shadow-xl space-y-2">
                <span className="font-mono-tech text-[8px] font-bold text-[#245C96]">
                  FLYER · PROGRAMA
                </span>
                <div className="space-y-1.5">
                  {['01 · Morning', '02 · Dialogue', '03 · Practice'].map((item, idx) => (
                    <div
                      key={item}
                      className="rounded px-2 py-1 text-[9px] font-semibold flex items-center justify-between"
                      style={{
                        backgroundColor: idx === 0 ? '#102B4F' : '#ECE7DC',
                        color: idx === 0 ? '#F4D58D' : '#142338',
                      }}
                    >
                      <span>{item}</span>
                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Shared Brand DNA Footer Strip */}
          <div className="mt-4 pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-tech">
            <span className="text-white/60">{zrsocCopy.dnaLabel}</span>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#133457] border border-white/25" />
              <span className="h-3 w-3 rounded-full bg-[#245C96] border border-white/25" />
              <span className="h-3 w-3 rounded-full bg-[#F4D58D]" />
              <span className="h-3 w-3 rounded-full bg-[#FAF8F4]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
