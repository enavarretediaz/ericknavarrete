import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Loader2,
  MapPin,
  MessageCircle,
  Monitor,
  Phone,
  Smartphone,
} from 'lucide-react';
import { CONTACT_INFO, type BrandLogosConfig } from '../data/portfolioData';
import type { AppRoute } from '../data/internalPagesData';
import { InternalHeroBackdrop } from '../components/InternalHeroBackdrop';
import { BrandMark } from '../components/BrandLogo';
import { FirstLayerRgpd } from '../components/PrivacyNoticeBox';
import { submitWeb3Form } from '../utils/submitWeb3Form';
import { useScrollFocusThread } from '../utils/useScrollFocusThread';

gsap.registerPlugin(ScrollTrigger);

interface TuWebRapidoPageProps {
  brandLogos: BrandLogosConfig;
  reducedMotion: boolean;
  onNavigateRoute: (route: AppRoute, anchorId?: string) => void;
}

type HostingOption = 'no-hosting' | 'has-hosting';
type LocalityOption = 'Oliva' | 'Piles' | 'Alrededores';

const AGREEMENT_OPTIONS: {
  id: HostingOption;
  label: string;
  price: string;
  subtitle: string;
  includes: string[];
}[] = [
  {
    id: 'no-hosting',
    label: 'Opción A: No tengo hosting',
    price: '15€ / mes',
    subtitle: 'Diseño 0€ · Cubre dominio y servidor',
    includes: [
      'Diseño web a medida adaptado al móvil',
      'Dominio propio y servidor gestionado',
      'Botón directo a tu WhatsApp o teléfono',
      'Contrato formal y sin permanencia',
    ],
  },
  {
    id: 'has-hosting',
    label: 'Opción B: Ya tengo hosting',
    price: '0€ / mes',
    subtitle: 'Diseño 0€ · Usamos tu servidor actual',
    includes: [
      'Diseño web a medida adaptado al móvil',
      'Instalación directa en tu hosting actual',
      'Botón directo a tu WhatsApp o teléfono',
      'Reseña en Google + caso de estudio',
    ],
  },
];

const AVAILABILITY_SLOTS = [
  'Plaza 01 (Disponible)',
  'Plaza 02 (Disponible)',
  'Plaza 03 (Disponible)',
  'Plaza 04 (Disponible)',
  'Plaza 05 (Disponible)',
];

const TRANSPARENCY_REASONS = [
  {
    num: '01 / Motivo',
    title: 'Casos reales en La Safor',
    body: 'Estoy actualizando mi portafolio local en Oliva y Piles. Prefiero invertir mi tiempo en negocios reales que funcionen y vendan, antes que en maquetas ficticias.',
  },
  {
    num: '02 / El intercambio',
    title: 'Diseño profesional a 0€',
    body: 'El diseño web queda cubierto. A cambio solo pido una reseña honesta en mi perfil de Google, un crédito discreto en el pie de página y permiso para mostrar tu proyecto.',
  },
  {
    num: '03 / Seriedad',
    title: 'Contrato formal desde el día 1',
    body: 'Aunque el costo sea mínimo, trabajamos en serio: definimos el alcance, firmamos un acuerdo simple y hablas directamente conmigo, sin intermediarios.',
  },
];

const SCOPE_ITEMS = [
  'Diseño limpio, rápido y adaptado al móvil (one-page o web sencilla de servicios).',
  'Estructura pensada para que tus clientes entiendan lo que haces y te escriban por WhatsApp o teléfono.',
  'Publicación y puesta en marcha sin que tengas que lidiar con nada técnico.',
  'Trato directo conmigo, sin agencias y sin tecnicismos.',
];

const PROCESS_STEPS = [
  {
    num: 'Paso 01',
    title: 'Envías tu solicitud',
    body: 'Completas el formulario en menos de 2 minutos contándome sobre tu negocio.',
  },
  {
    num: 'Paso 02',
    title: 'Reviso si encaja',
    body: 'Analizo cada propuesta personalmente para asegurarme de poder darte un buen resultado.',
  },
  {
    num: 'Paso 03',
    title: 'Arrancamos juntos',
    body: 'Si quedas seleccionado para una de las 5 plazas, firmamos un acuerdo simple y empezamos el diseño.',
  },
];

function ThreadNode({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="hidden md:flex absolute -left-[25px] top-1.5 h-3.5 w-3.5 items-center justify-center rounded-full border transition-all duration-300"
      style={{
        borderColor: active ? '#FFEC66' : 'rgba(134,82,168,0.55)',
        backgroundColor: active ? '#663785' : '#141218',
        boxShadow: active ? '0 0 16px rgba(255, 236, 102, 0.55)' : 'none',
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
        style={{ backgroundColor: active ? '#FFEC66' : 'rgba(255,255,255,0.35)' }}
      />
    </span>
  );
}

function LocalBusinessPreviewMockup({
  hostingOption,
  onSelectCta,
}: {
  hostingOption: HostingOption;
  onSelectCta: () => void;
}) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="rounded-2xl border border-white/12 bg-[#16151A]/95 overflow-hidden shadow-[0_32px_72px_-18px_rgba(0,0,0,0.85)]">
      {/* macOS Top Browser Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#1B1922]">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F26363]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F5BD4F]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#4EC97A]" />
        </div>

        <span className="font-mono-tech text-[10px] text-white/55 truncate">
          tunegocio-oliva.es
        </span>

        <div
          role="group"
          aria-label="Vista previa"
          className="flex items-center gap-1 rounded-lg bg-white/[0.05] p-0.5"
        >
          <button
            type="button"
            onClick={() => setDevice('desktop')}
            aria-pressed={device === 'desktop'}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono-tech text-[10px] transition-colors cursor-pointer"
            style={{
              backgroundColor: device === 'desktop' ? '#663785' : 'transparent',
              color: device === 'desktop' ? '#FFEC66' : 'rgba(255,255,255,0.6)',
            }}
          >
            <Monitor className="h-3 w-3" aria-hidden="true" />
            <span className="hidden sm:inline">Web</span>
          </button>
          <button
            type="button"
            onClick={() => setDevice('mobile')}
            aria-pressed={device === 'mobile'}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono-tech text-[10px] transition-colors cursor-pointer"
            style={{
              backgroundColor: device === 'mobile' ? '#663785' : 'transparent',
              color: device === 'mobile' ? '#FFEC66' : 'rgba(255,255,255,0.6)',
            }}
          >
            <Smartphone className="h-3 w-3" aria-hidden="true" />
            <span className="hidden sm:inline">Móvil</span>
          </button>
        </div>
      </div>

      {/* Interactive Local Web Mockup Stage */}
      <div className="p-5 sm:p-6 bg-gradient-to-b from-[#1A1722] to-[#131118]">
        {device === 'desktop' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono-tech text-[11px] font-semibold tracking-wide text-white">
                TU NEGOCIO LOCAL
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[#FFEC66]">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>Oliva · Piles</span>
              </span>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
              <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#B892D6]">
                ESTRUCTURA CLARA PARA CONVERTIR VISITAS EN CONSULTAS
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold leading-snug text-white">
                Qué haces, dónde estás y cómo escribirte en 1 clic.
              </h3>
              <p className="text-xs leading-relaxed text-white/70">
                Web rápida sin vueltas: servicios claros, ubicación en La Safor y botón directo a
                tu WhatsApp o teléfono.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={onSelectCta}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFEC66] px-3 py-1.5 text-[11px] font-bold text-[#141218] cursor-pointer transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Escribir por WhatsApp</span>
                </button>
                <span className="inline-flex items-center gap-1 rounded-lg border border-white/14 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/80">
                  <Phone className="h-3 w-3" aria-hidden="true" />
                  <span>Llamar ahora</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Diseño', val: '0 €' },
                {
                  label: hostingOption === 'no-hosting' ? 'Hosting + Dom.' : 'Tu hosting',
                  val: hostingOption === 'no-hosting' ? '15 €/mes' : '0 €/mes',
                },
                { label: 'Plazas', val: '5 locales' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-[#1B1824] p-2.5"
                >
                  <p className="font-mono-tech text-[9px] text-white/55">{stat.label}</p>
                  <p className="text-sm font-extrabold text-[#FFEC66] tabular-nums">{stat.val}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto w-[235px] rounded-[26px] border-[3px] border-[#2E2A3A] bg-[#131118] p-3.5 shadow-[0_20px_44px_-12px_rgba(0,0,0,0.85)]">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/15" aria-hidden="true" />
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] font-bold text-white">TU NEGOCIO</span>
                <span className="font-mono-tech text-[9px] text-[#FFEC66]">Oliva · Piles</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 space-y-2">
                <p className="text-sm font-extrabold leading-tight text-white">
                  Adaptada 100% al móvil
                </p>
                <p className="text-[11px] leading-relaxed text-white/70">
                  Tus clientes de Oliva y Piles te encuentran y te escriben al instante desde el
                  teléfono.
                </p>
              </div>
              <button
                type="button"
                onClick={onSelectCta}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FFEC66] px-3 py-2 text-xs font-bold text-[#141218] cursor-pointer"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp directo</span>
              </button>
              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono-tech text-[9px] text-white/55">
                <span>Diseño a medida</span>
                <span>0 €</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function TuWebRapidoPage({
  brandLogos,
  reducedMotion,
  onNavigateRoute,
}: TuWebRapidoPageProps) {
  const [scrollProgress, setScrollProgress] = useState(0.04);
  const [activeChapter, setActiveChapter] = useState(0);

  const [selectedOption, setSelectedOption] = useState<HostingOption>('no-hosting');
  const [selectedSlot, setSelectedSlot] = useState<number>(0);

  // Form state
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [locality, setLocality] = useState<LocalityOption>('Oliva');
  const [contactInput, setContactInput] = useState('');
  const [socialOrWebUrl, setSocialOrWebUrl] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [botcheck, setBotcheck] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const pageRef = useRef<HTMLDivElement | null>(null);
  const threadFillRef = useRef<HTMLDivElement | null>(null);

  useScrollFocusThread({
    rootRef: pageRef,
    threadFillRef,
    reducedMotion,
    onProgress: setScrollProgress,
  });

  // Track which chapter is centered for left thread indicator nodes
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const sectionIds = [
      'promo-hero',
      'promo-acuerdo',
      'promo-disponibilidad',
      'promo-motivo',
      'promo-alcance',
      'promo-proceso',
      'postular',
    ];

    const ctx = gsap.context(() => {
      sectionIds.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveChapter(idx),
          onEnterBack: () => setActiveChapter(idx),
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [reducedMotion]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim()) {
      setErrorMsg('Por favor, escribe tu nombre y apellido.');
      return;
    }
    if (!businessName.trim()) {
      setErrorMsg('Indica el nombre de tu negocio.');
      return;
    }

    const contactVal = contactInput.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
    const digitsOnly = contactVal.replace(/\D/g, '');
    const isPhone = digitsOnly.length >= 6;

    if (!isEmail && !isPhone) {
      setErrorMsg('Ingresa un WhatsApp (teléfono) o correo electrónico válido.');
      return;
    }

    if (!businessDescription.trim()) {
      setErrorMsg('Cuéntame brevemente qué hace tu negocio y qué te gustaría mejorar.');
      return;
    }

    if (!acceptedTerms) {
      setErrorMsg(
        'Debes confirmar que entiendes que hay 5 plazas disponibles y que la solicitud será revisada.'
      );
      return;
    }

    const optionLabel =
      selectedOption === 'no-hosting'
        ? 'Opción A: No tengo hosting (15€/mes)'
        : 'Opción B: Ya tengo hosting (0€/mes)';

    setSubmitting(true);
    try {
      await submitWeb3Form({
        subject: `[Convocatoria Oliva & Piles] ${businessName.trim()} (${locality})`,
        name: fullName.trim(),
        email: isEmail ? contactVal : CONTACT_INFO.publicEmail,
        phone: contactVal,
        projectType: `${optionLabel} · ${AVAILABILITY_SLOTS[selectedSlot]}`,
        preferredChannel: isEmail ? 'Email' : 'WhatsApp',
        sourcePage: 'Convocatoria Local (/tuwebrapido)',
        message: [
          `Nombre y apellido: ${fullName.trim()}`,
          `Nombre del negocio: ${businessName.trim()}`,
          `Localidad: ${locality}`,
          `WhatsApp o Email: ${contactVal}`,
          `Instagram / Google Maps / Web actual: ${socialOrWebUrl.trim() || '-'}`,
          `Opción de acuerdo preferida: ${optionLabel}`,
          `Plaza seleccionada: ${AVAILABILITY_SLOTS[selectedSlot]}`,
          '',
          `Descripción y objetivo:\n${businessDescription.trim()}`,
        ].join('\n'),
        botcheck,
      });
      setSubmitted(true);
    } catch {
      setErrorMsg(
        'No se pudo enviar la solicitud en este momento. Si quieres, escríbeme directo por WhatsApp o a info@ericknavarrete.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="top"
      ref={pageRef}
      className="relative min-h-screen bg-[#141218] text-white selection:bg-[#663785] selection:text-white"
    >
      {/* Single Unified Studio Backdrop (matches /deck) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <InternalHeroBackdrop theme="dark" reducedMotion={reducedMotion} />
      </div>

      {/* Dedicated Promo Top Bar (Deck-style minimal HUD, not in site menu) */}
      <header className="fixed top-0 inset-x-0 z-40">
        <div className="h-[3px] w-full bg-white/10">
          <div
            className="h-full transition-[width] duration-150"
            style={{
              width: `${scrollProgress * 100}%`,
              background: 'linear-gradient(90deg, #663785 0%, #8652A8 60%, #FFEC66 100%)',
            }}
          />
        </div>

        <div
          className="mx-auto flex h-16 max-w-[1260px] items-center justify-between gap-4 px-4 sm:px-8 backdrop-blur-md"
          style={{
            backgroundColor: 'rgba(20, 18, 24, 0.78)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/');
            }}
            className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
            aria-label="Erick Navarrete"
          >
            <BrandMark brandLogos={brandLogos} theme="dark" size="header" />
          </a>

          <p className="font-mono-tech text-[10px] sm:text-xs font-medium tracking-[0.12em] text-[#FFEC66] whitespace-nowrap truncate">
            CONVOCATORIA LOCAL · 5 PLAZAS · OLIVA Y PILES
          </p>
        </div>
      </header>

      {/* Main Single-Thread Visual Storytelling Container */}
      <div className="relative z-10 mx-auto max-w-[1260px] px-4 pt-28 pb-24 sm:px-8 lg:px-10">
        <div className="relative md:pl-10">
          {/* Glowing Vertical Story Thread Spine */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-3 top-6 bottom-12 w-[2px] bg-white/[0.08] rounded-full overflow-hidden"
          >
            <div
              ref={threadFillRef}
              className="h-full w-full origin-top rounded-full"
              style={{
                transform: 'scaleY(0.04)',
                background: 'linear-gradient(180deg, #663785 0%, #8652A8 55%, #FFEC66 100%)',
                boxShadow: '0 0 14px rgba(134, 82, 168, 0.7)',
              }}
            />
          </div>

          {/* ================================================================= */}
          {/* HERO                                                              */}
          {/* ================================================================= */}
          <section
            id="promo-hero"
            className="relative min-h-[78svh] flex flex-col justify-center pb-20 sm:pb-24"
          >
            <ThreadNode active={activeChapter === 0} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="story-reveal font-mono-tech text-xs font-medium tracking-[0.16em] text-[#FFEC66]">
                  OLIVA &amp; PILES · EDICIÓN LIMITADA
                </p>

                <h1 className="story-reveal display-headline text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold text-white leading-[1.04]">
                  Diseño la web de tu negocio a costo casi cero.
                </h1>

                <p className="story-reveal text-base sm:text-lg leading-relaxed text-white/80 max-w-[58ch]">
                  Abro 5 plazas para negocios locales de Oliva y Piles. Yo pongo el diseño a
                  medida; tú solo cubres lo básico (15€/mes de hosting y dominio, o 0€ si ya tienes
                  uno) a cambio de una reseña en Google y permiso para mostrar tu caso en mi
                  portafolio.
                </p>

                <div className="story-reveal space-y-3 pt-2">
                  <div>
                    <button
                      type="button"
                      onClick={() => scrollToSection('postular')}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#FFEC66] px-6 py-4 text-sm sm:text-base font-extrabold text-[#141218] shadow-[0_18px_40px_-12px_rgba(255,236,102,0.45)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>Solicitar una de las 5 plazas →</span>
                    </button>
                  </div>
                  <p className="font-mono-tech text-[11px] sm:text-xs text-white/60">
                    +10 años de experiencia · Hablas directamente conmigo · Contrato formal
                  </p>
                </div>
              </div>

              <div className="story-reveal lg:col-span-5">
                <LocalBusinessPreviewMockup
                  hostingOption={selectedOption}
                  onSelectCta={() => scrollToSection('postular')}
                />
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* RESUMEN DEL ACUERDO (DOS OPCIONES)                                */}
          {/* ================================================================= */}
          <section id="promo-acuerdo" className="relative py-16 sm:py-24 border-t border-white/10">
            <ThreadNode active={activeChapter === 1} />

            <div className="space-y-8">
              <div className="story-reveal space-y-2.5 max-w-3xl">
                <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                  RESUMEN DEL ACUERDO · DOS OPCIONES CLARAS
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  Elige según si ya tienes servidor o no
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {AGREEMENT_OPTIONS.map((option) => {
                  const isSelected = selectedOption === option.id;
                  return (
                    <div
                      key={option.id}
                      className={`story-reveal rounded-2xl p-6 sm:p-8 border transition-all duration-200 flex flex-col justify-between gap-6 ${
                        isSelected
                          ? 'bg-[#1B1824]/95 border-[#FFEC66]/70 shadow-[0_26px_54px_-20px_rgba(102,55,133,0.5)]'
                          : 'bg-white/[0.04] border-white/12 hover:border-white/25 backdrop-blur-sm'
                      }`}
                    >
                      <div className="space-y-5">
                        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                          <div className="space-y-1.5">
                            <p className="font-mono-tech text-xs font-semibold tracking-[0.08em] text-[#FFEC66]">
                              {option.label}
                            </p>
                            <p className="text-sm font-medium text-white/75">{option.subtitle}</p>
                          </div>
                          <p className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums shrink-0">
                            {option.price}
                          </p>
                        </div>

                        <ul className="space-y-3">
                          {option.includes.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-snug text-white/85"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#FFEC66]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedOption(option.id);
                            scrollToSection('postular');
                          }}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-bold transition-all duration-150 cursor-pointer whitespace-nowrap"
                          style={{
                            backgroundColor: isSelected ? '#663785' : 'rgba(255,255,255,0.06)',
                            color: isSelected ? '#FFEC66' : '#FFFFFF',
                            border: isSelected
                              ? '1px solid rgba(255, 236, 102, 0.45)'
                              : '1px solid rgba(255, 255, 255, 0.14)',
                          }}
                        >
                          <span>Elegir esta opción y postular</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* DISPONIBILIDAD                                                    */}
          {/* ================================================================= */}
          <section
            id="promo-disponibilidad"
            className="relative py-16 sm:py-24 border-t border-white/10"
          >
            <ThreadNode active={activeChapter === 2} />

            <div className="space-y-8">
              <div className="story-reveal space-y-3 max-w-3xl">
                <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                  DISPONIBILIDAD
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  5 plazas seleccionadas
                </h2>
                <p className="text-base leading-relaxed text-white/80">
                  No es un sorteo al azar: reviso personalmente cada solicitud para elegir 5
                  negocios locales con los que pueda construir un buen resultado en una web simple.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {AVAILABILITY_SLOTS.map((slot, idx) => {
                  const active = selectedSlot === idx;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedSlot(idx);
                        scrollToSection('postular');
                      }}
                      className={`story-reveal rounded-2xl p-4 border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                        active
                          ? 'bg-[#1B1824] border-[#FFEC66]/70 -translate-y-0.5 shadow-[0_18px_36px_-14px_rgba(102,55,133,0.5)]'
                          : 'bg-white/[0.04] border-white/12 hover:border-white/30'
                      }`}
                    >
                      <span className="font-mono-tech text-xs font-bold text-[#FFEC66]">
                        0{idx + 1} / 05
                      </span>
                      <span className="text-sm font-bold text-white leading-snug">{slot}</span>
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-white/60">
                        <span>Elegir plaza</span>
                        <ArrowDown className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* ¿POR QUÉ HAGO ESTO?                                               */}
          {/* ================================================================= */}
          <section id="promo-motivo" className="relative py-16 sm:py-24 border-t border-white/10">
            <ThreadNode active={activeChapter === 3} />

            <div className="space-y-8">
              <div className="story-reveal space-y-2.5 max-w-3xl">
                <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                  TRANSPARENCIA TOTAL
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  ¿Por qué el precio es tan bajo?
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {TRANSPARENCY_REASONS.map((item, idx) => (
                  <div
                    key={item.num}
                    className={`story-reveal rounded-2xl p-6 border flex flex-col justify-between gap-4 ${
                      idx === 1
                        ? 'border-[#8652A8]/60 bg-[#1B1824]/95 shadow-[0_24px_48px_-18px_rgba(102,55,133,0.45)]'
                        : 'border-white/10 bg-white/[0.04] backdrop-blur-sm'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <p className="font-mono-tech text-[11px] font-medium tracking-[0.1em] text-[#FFEC66]">
                        {item.num}
                      </p>
                      <h3 className="text-xl font-extrabold text-white leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-white/78">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* ¿QUÉ INCLUYE TU WEB?                                              */}
          {/* ================================================================= */}
          <section id="promo-alcance" className="relative py-16 sm:py-24 border-t border-white/10">
            <ThreadNode active={activeChapter === 4} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="story-reveal lg:col-span-5 space-y-3">
                <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                  ALCANCE DEL PROYECTO
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl font-extrabold text-white">
                  Lo justo para que funcione bien
                </h2>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SCOPE_ITEMS.map((item, idx) => (
                  <div
                    key={item}
                    className="story-reveal rounded-2xl border border-white/10 bg-white/[0.04] p-5 space-y-3 backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold text-[#FFEC66]">
                        0{idx + 1}
                      </span>
                      <Check className="h-4 w-4 text-[#4EC97A]" aria-hidden="true" />
                    </div>
                    <p className="text-sm leading-relaxed text-white/85">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* ¿CÓMO FUNCIONA?                                                   */}
          {/* ================================================================= */}
          <section id="promo-proceso" className="relative py-16 sm:py-24 border-t border-white/10">
            <ThreadNode active={activeChapter === 5} />

            <div className="space-y-8">
              <div className="story-reveal space-y-2.5 max-w-3xl">
                <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                  PROCESO SIMPLE
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  En tres pasos
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="story-reveal rounded-2xl border border-white/10 bg-[#1B1824]/90 p-6 space-y-3"
                  >
                    <p className="font-mono-tech text-xs font-semibold tracking-[0.1em] text-[#FFEC66]">
                      {step.num}
                    </p>
                    <h3 className="text-xl font-extrabold text-white">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-white/78">{step.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* FORMULARIO: POSTULA TU NEGOCIO                                    */}
          {/* ================================================================= */}
          <section id="postular" className="relative py-16 sm:py-24 border-t border-white/10">
            <ThreadNode active={activeChapter === 6} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="story-reveal lg:col-span-5 space-y-5">
                <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                  CONVOCATORIA ABIERTA
                </p>
                <h2 className="display-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  Postula tu negocio
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-white/80">
                  Cuéntame brevemente qué haces. Si tu negocio encaja con una de las 5 plazas, te
                  escribo para coordinar una llamada rápida y arrancar.
                </p>

                {/* Active Selection Context */}
                <div className="rounded-2xl border border-[#8652A8]/45 bg-[#1B1824]/95 p-5 space-y-3">
                  <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#FFEC66]">
                    OPCIÓN SELECCIONADA
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-white">
                      {selectedOption === 'no-hosting'
                        ? 'Opción A: No tengo hosting'
                        : 'Opción B: Ya tengo hosting'}
                    </span>
                    <span className="font-mono-tech text-sm font-bold text-[#FFEC66]">
                      {selectedOption === 'no-hosting' ? '15€ / mes' : '0€ / mes'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {AGREEMENT_OPTIONS.map((opt) => {
                      const active = selectedOption === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedOption(opt.id)}
                          className="rounded-lg px-3 py-1.5 font-mono-tech text-[10px] font-semibold transition-colors cursor-pointer"
                          style={{
                            backgroundColor: active ? '#663785' : 'rgba(255,255,255,0.05)',
                            color: active ? '#FFEC66' : 'rgba(255,255,255,0.7)',
                          }}
                        >
                          {opt.id === 'no-hosting' ? 'Opción A · 15€' : 'Opción B · 0€'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Application Form */}
              <div className="story-reveal lg:col-span-7">
                <div className="rounded-[24px] border border-white/12 bg-[#1B1824]/95 p-6 sm:p-8 lg:p-10 shadow-[0_32px_72px_-20px_rgba(0,0,0,0.85)]">
                  {submitted ? (
                    <div className="py-4 space-y-5">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#663785] text-[#FFEC66]">
                        <Check className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                        Solicitud recibida
                      </h3>
                      <p className="text-base leading-relaxed text-white/85">
                        ¡Gracias por postularte! Ya recibí los datos de tu negocio. Voy a revisar tu
                        solicitud y te escribo personalmente en unos días para confirmarte si entras
                        en una de las 5 plazas.
                      </p>
                      <div className="pt-2 flex flex-wrap gap-3">
                        <a
                          href={CONTACT_INFO.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-[#FFEC66] px-5 py-3 text-xs sm:text-sm font-bold text-[#141218] transition-transform hover:-translate-y-0.5"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Escribir por WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setFullName('');
                            setBusinessName('');
                            setContactInput('');
                            setSocialOrWebUrl('');
                            setBusinessDescription('');
                            setAcceptedTerms(false);
                            setErrorMsg(null);
                          }}
                          className="rounded-xl border border-white/14 bg-white/[0.05] px-5 py-3 text-xs sm:text-sm font-semibold text-white/85 hover:bg-white/[0.1] cursor-pointer"
                        >
                          Enviar otra solicitud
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
                            htmlFor="promo-name"
                            className="block font-mono-tech text-[11px] font-medium tracking-[0.06em] text-white/85 mb-2"
                          >
                            Nombre y apellido *
                          </label>
                          <input
                            id="promo-name"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => {
                              setFullName(e.target.value);
                              if (errorMsg) setErrorMsg(null);
                            }}
                            placeholder="Ej. Laura García"
                            autoComplete="name"
                            className="w-full rounded-xl border border-white/12 bg-[#131118] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FFEC66] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="promo-business"
                            className="block font-mono-tech text-[11px] font-medium tracking-[0.06em] text-white/85 mb-2"
                          >
                            Nombre del negocio *
                          </label>
                          <input
                            id="promo-business"
                            type="text"
                            required
                            value={businessName}
                            onChange={(e) => {
                              setBusinessName(e.target.value);
                              if (errorMsg) setErrorMsg(null);
                            }}
                            placeholder="Ej. Clínica Dental Safor"
                            className="w-full rounded-xl border border-white/12 bg-[#131118] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FFEC66] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="promo-locality"
                            className="block font-mono-tech text-[11px] font-medium tracking-[0.06em] text-white/85 mb-2"
                          >
                            Localidad *
                          </label>
                          <select
                            id="promo-locality"
                            value={locality}
                            onChange={(e) => setLocality(e.target.value as LocalityOption)}
                            className="w-full rounded-xl border border-white/12 bg-[#131118] px-4 py-3 text-sm text-white focus:border-[#FFEC66] focus:outline-none cursor-pointer"
                          >
                            <option value="Oliva">Oliva</option>
                            <option value="Piles">Piles</option>
                            <option value="Alrededores">Alrededores</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="promo-contact"
                            className="block font-mono-tech text-[11px] font-medium tracking-[0.06em] text-white/85 mb-2"
                          >
                            WhatsApp o Email *
                          </label>
                          <input
                            id="promo-contact"
                            type="text"
                            required
                            value={contactInput}
                            onChange={(e) => {
                              setContactInput(e.target.value);
                              if (errorMsg) setErrorMsg(null);
                            }}
                            placeholder="Ej. 612 345 678 o hola@negocio.es"
                            className="w-full rounded-xl border border-white/12 bg-[#131118] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FFEC66] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="promo-link"
                          className="block font-mono-tech text-[11px] font-medium tracking-[0.06em] text-white/85 mb-2"
                        >
                          Enlace a Instagram, Google Maps o web actual
                        </label>
                        <input
                          id="promo-link"
                          type="text"
                          value={socialOrWebUrl}
                          onChange={(e) => setSocialOrWebUrl(e.target.value)}
                          placeholder="Ej. @tunegocio o https://..."
                          className="w-full rounded-xl border border-white/12 bg-[#131118] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FFEC66] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="promo-desc"
                          className="block font-mono-tech text-[11px] font-medium tracking-[0.06em] text-white/85 mb-2"
                        >
                          ¿Qué hace tu negocio y qué te gustaría mejorar con la web? *
                        </label>
                        <textarea
                          id="promo-desc"
                          rows={4}
                          required
                          value={businessDescription}
                          onChange={(e) => {
                            setBusinessDescription(e.target.value);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          placeholder="Cuéntame a qué se dedica tu negocio, qué servicios ofreces y qué te gustaría mejorar con la web..."
                          className="w-full rounded-xl border border-white/12 bg-[#131118] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FFEC66] focus:outline-none resize-y"
                        />
                      </div>

                      <label
                        htmlFor="promo-terms"
                        className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#141218]/90 p-3.5 text-xs sm:text-sm text-white/90 cursor-pointer"
                      >
                        <input
                          id="promo-terms"
                          type="checkbox"
                          checked={acceptedTerms}
                          onChange={(e) => {
                            setAcceptedTerms(e.target.checked);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          required
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[#8652A8] cursor-pointer"
                        />
                        <span>
                          Entiendo que hay 5 plazas disponibles y que mi solicitud será revisada antes
                          de confirmar el inicio del proyecto.
                        </span>
                      </label>

                      {errorMsg && (
                        <p
                          role="alert"
                          className="rounded-xl px-4 py-3 text-xs font-bold bg-[#FFEC66] text-[#141218]"
                        >
                          {errorMsg}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFEC66] px-6 py-4 text-sm sm:text-base font-extrabold text-[#141218] shadow-[0_18px_40px_-14px_rgba(255,236,102,0.4)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer disabled:opacity-65 disabled:cursor-wait"
                      >
                        <span>{submitting ? 'Enviando solicitud...' : 'Enviar solicitud →'}</span>
                        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                      </button>

                      <FirstLayerRgpd lang="es" className="pt-1" />
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
