import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Clock,
  Loader2,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  RotateCw,
} from 'lucide-react';
import { CONTACT_INFO, type BrandLogosConfig } from '../data/portfolioData';
import type { AppRoute } from '../data/internalPagesData';
import { InternalHeroBackdrop } from '../components/InternalHeroBackdrop';
import { BrandMark } from '../components/BrandLogo';
import { FirstLayerRgpd } from '../components/PrivacyNoticeBox';
import { submitWeb3Form } from '../utils/submitWeb3Form';
import { useScrollFocusThread } from '../utils/useScrollFocusThread';
import cafeHeroImg from '../assets/images/cafe_hero_oliva_1797621890967.jpg';
import cafePastryImg from '../assets/images/cafe_pastry_spread_1797621891774.jpg';
import cafeCornerImg from '../assets/images/cafe_interior_corner_1797621891231.jpg';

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
  ctaLabel: string;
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
    ctaLabel: 'Postularme.',
  },
  {
    id: 'has-hosting',
    label: 'Opción B: Ya tengo hosting y dominio.',
    price: '0€ / mes',
    subtitle: 'Diseño 0€ · Usamos tu servidor actual',
    includes: [
      'Diseño web a medida adaptado al móvil',
      'Instalación directa en tu hosting actual',
      'Botón directo a tu WhatsApp o teléfono',
      'Reseña en Google + caso de estudio',
    ],
    ctaLabel: 'Elegir esta opción y postular',
  },
];

const AVAILABILITY_SLOTS = [
  { code: '01 / 05', label: 'Plaza 01 (Disponible)', action: 'Reclamar plaza' },
  { code: '02 / 05', label: 'Plaza 02 (Disponible)', action: 'Reclamar plaza' },
  { code: '03 / 05', label: 'Plaza 03 (Disponible)', action: 'Reclamar plaza' },
  { code: '04 / 05', label: 'Plaza 04 (Disponible)', action: 'Reclamar plaza' },
  { code: '05 / 05', label: 'Plaza 05 (Disponible)', action: 'Reclamar plaza' },
];

const TRANSPARENCY_REASONS = [
  {
    num: '01 / Motivo',
    title: 'Casos reales en La Safor',
    body: 'Estoy actualizando mi portafolio local en la zona. Prefiero invertir mi tiempo en negocios reales que funcionen y vendan, antes que en maquetas ficticias.',
  },
  {
    num: '02 / El intercambio',
    title: 'Diseño profesional a 0€',
    body: 'El diseño web queda cubierto. A cambio solo pido una reseña honesta en mi perfil de Google, un crédito discreto en el pie de página y permiso para mostrar tu proyecto como parte de mi portfolio profesional.',
  },
  {
    num: '03 / Seriedad',
    title: 'Contrato formal desde el día 1',
    body: 'Aunque el costo sea mínimo, trabajamos en serio: definimos el alcance, firmamos un acuerdo simple y hablas directamente conmigo, sin intermediarios.',
  },
];

const SCOPE_ITEMS = [
  {
    num: '01',
    text: 'Diseño limpio, rápido y adaptado al móvil (one-page o web sencilla de servicios).',
  },
  {
    num: '02',
    text: 'Estructura pensada para que tus clientes entiendan lo que haces y te escriban por WhatsApp o teléfono.',
  },
  {
    num: '03',
    text: 'Publicación y puesta en marcha sin que tengas que lidiar con nada técnico.',
  },
  {
    num: '04',
    text: 'Trato directo conmigo, sin agencias y sin tecnicismos.',
  },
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

type CafeMenuCategory = 'desayunos' | 'panaderia' | 'cafe';

const CAFE_MENU_TABS: { id: CafeMenuCategory; label: string }[] = [
  { id: 'desayunos', label: 'Desayunos' },
  { id: 'panaderia', label: 'Panadería' },
  { id: 'cafe', label: 'Café' },
];

const CAFE_MENU: Record<
  CafeMenuCategory,
  { name: string; desc: string; price: string; note?: string }[]
> = {
  desayunos: [
    {
      name: 'Tostada de tomate rallado y AOVE',
      desc: 'Pan de hogaza de masa madre tostado en el momento, tomate valenciano y aceite de primera prensada.',
      price: '3,80€',
    },
    {
      name: 'Croissant de mantequilla artesanal',
      desc: 'Fermentación de 48 horas con mantequilla de pasto, crujiente por fuera y tierno por dentro.',
      price: '2,60€',
      note: 'Recién salido 08:00',
    },
    {
      name: 'Brioche con aguacate y huevo pochado',
      desc: 'Pan brioche casero, ralladura de lima, semillas de sésamo tostadas y brotes frescos.',
      price: '7,40€',
    },
    {
      name: 'Yogur griego con naranja y granola',
      desc: 'Granola horneada en casa con almendra local, miel de azahar y gajos de naranja de Oliva.',
      price: '5,20€',
    },
  ],
  panaderia: [
    {
      name: 'Hogaza de trigo antiguo (1 kg)',
      desc: 'Harina molida a la piedra, corteza caramelizada y miga jugosa de larga conservación.',
      price: '4,60€',
      note: 'Más pedida',
    },
    {
      name: 'Barra de espelta integral',
      desc: 'Ligera, aromática y fácil de digerir, ideal para desayunos o bocadillos del día.',
      price: '2,20€',
    },
    {
      name: 'Coca de aceite y romero',
      desc: 'Receta tradicional con aceite de oliva virgen extra, sal en escamas y romero fresco.',
      price: '3,40€',
    },
    {
      name: 'Hogaza de nueces y pasas',
      desc: 'Pan rústico equilibrado, perfecto para acompañar quesos curados o tomar solo.',
      price: '5,40€',
      note: 'Vie – Dom',
    },
  ],
  cafe: [
    {
      name: 'Espresso doble de temporada',
      desc: 'Tueste ligero con notas dulces a cacao, avellana y un toque cítrico suave.',
      price: '2,20€',
    },
    {
      name: 'Flat white',
      desc: 'Doble espresso con leche vaporizada sedosa (también disponible en avena o almendra).',
      price: '3,40€',
    },
    {
      name: 'Cold brew con piel de naranja',
      desc: 'Extracción en frío de 18 horas servida sobre hielo cristalino y aroma natural de azahar.',
      price: '3,80€',
    },
    {
      name: 'Matcha latte ceremonial',
      desc: 'Té verde japonés batido al momento con leche caliente o fría.',
      price: '4,10€',
    },
  ],
};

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

/**
 * Interactive scrollable browser/mobile prototype of an everyday local business
 * (Casa Naranjo · Obrador & Café). Adapts automatically at 400px with no view toggles.
 */
function LocalBusinessInteractiveMockup() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeNav, setActiveNav] = useState<'carta' | 'obrador' | 'horario'>('carta');
  const [menuTab, setMenuTab] = useState<CafeMenuCategory>('desayunos');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [reservedItems, setReservedItems] = useState<string[]>([]);

  const toastTimerRef = useRef<number | null>(null);

  const showToast = (message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const jumpToCafeSection = (section: 'inicio' | 'carta' | 'obrador' | 'horario') => {
    if (section !== 'inicio') {
      setActiveNav(section);
    }
    const target = scrollRef.current?.querySelector<HTMLElement>(`[data-cafe-sec="${section}"]`);
    if (target && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: section === 'inicio' ? 0 : target.offsetTop - 56,
        behavior: 'smooth',
      });
    }
  };

  const handleToggleItem = (itemName: string) => {
    setReservedItems((prev) => {
      if (prev.includes(itemName)) {
        showToast(`Quitado de tu encargo: ${itemName}`);
        return prev.filter((name) => name !== itemName);
      }
      showToast(`Añadido para recoger hoy: ${itemName}`);
      return [...prev, itemName];
    });
  };

  return (
    <div className="w-full max-w-[1060px] mx-auto">
      {/* Frame adapts automatically at 400px breakpoint (no manual view toggle) */}
      <div className="overflow-hidden border border-white/15 bg-[#FAF7F2] shadow-[0_38px_90px_-24px_rgba(0,0,0,0.9)] max-[400px]:max-w-[340px] max-[400px]:mx-auto max-[400px]:rounded-[32px] max-[400px]:border-[4px] max-[400px]:border-[#2C2836] min-[400px]:rounded-2xl">
        {/* Phone Top Notch (< 400px) */}
        <div className="hidden max-[400px]:flex flex-col items-center gap-1.5 pt-2.5 pb-2 bg-[#1F1D26] border-b border-white/10">
          <span className="h-1.5 w-14 rounded-full bg-white/18" aria-hidden="true" />
          <div className="inline-flex items-center gap-1 font-mono-tech text-[9px] text-white/60">
            <Lock className="h-2.5 w-2.5" aria-hidden="true" />
            <span>casanaranjo.es</span>
          </div>
        </div>

        {/* Desktop Browser Chrome (>= 400px) */}
        <div className="hidden min-[400px]:flex items-center justify-between gap-4 px-4 py-2.5 bg-[#201D27] border-b border-white/10">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F26363]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5BD4F]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#4EC97A]" />
          </div>

          <div className="flex-1 max-w-[380px] flex items-center justify-center gap-1.5 rounded-md bg-white/[0.07] px-3 py-1 font-mono-tech text-[11px] text-white/75 truncate">
            <Lock className="h-3 w-3 text-[#4EC97A] shrink-0" aria-hidden="true" />
            <span className="truncate">https://casanaranjo.es</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                jumpToCafeSection('inicio');
                showToast('Vista recargada');
              }}
              aria-label="Volver al inicio del sitio"
              className="text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="hidden sm:inline-flex items-center gap-1 font-mono-tech text-[10px] text-white/45 whitespace-nowrap">
              <span>Desliza</span>
              <ArrowDown className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Scrollable Website Viewport */}
        <div
          ref={scrollRef}
          data-lenis-prevent
          className="relative h-[520px] sm:h-[580px] max-[400px]:h-[540px] overflow-y-auto overscroll-contain bg-[#FAF7F2] text-[#231D1A] text-left"
          style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(166,93,46,0.45) #F1EBE1' }}
        >
          {/* Sticky Cafe Navbar */}
          <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-8 h-14 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E6DED3]">
            <button
              type="button"
              onClick={() => jumpToCafeSection('inicio')}
              className="flex flex-col leading-none text-left cursor-pointer group shrink-0"
            >
              <span className="text-[15px] sm:text-base font-extrabold tracking-[-0.02em] text-[#231D1A] group-hover:text-[#A65D2E] transition-colors">
                Casa Naranjo
              </span>
              <span className="font-mono-tech text-[8.5px] tracking-[0.16em] uppercase text-[#8A776A] mt-0.5">
                Obrador &amp; Café
              </span>
            </button>

            <nav
              aria-label="Navegación de Casa Naranjo"
              className="hidden min-[400px]:flex items-center gap-5 sm:gap-7"
            >
              {(
                [
                  { id: 'carta', label: 'Carta' },
                  { id: 'obrador', label: 'El obrador' },
                  { id: 'horario', label: 'Horario' },
                ] as const
              ).map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => jumpToCafeSection(link.id)}
                  className={`text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeNav === link.id
                      ? 'text-[#A65D2E]'
                      : 'text-[#5C4E45] hover:text-[#231D1A]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={() =>
                showToast(
                  reservedItems.length > 0
                    ? `Encargo listo: ${reservedItems.length} producto${reservedItems.length > 1 ? 's' : ''} para recoger hoy.`
                    : 'Mesa para 2 disponible hoy a las 10:30 · C/ de la Pau, 14.'
                )
              }
              className="rounded-lg bg-[#231D1A] px-3.5 py-2 text-[11px] sm:text-xs font-semibold text-[#FAF7F2] hover:bg-[#A65D2E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {reservedItems.length > 0 ? `Encargo (${reservedItems.length})` : 'Reservar'}
            </button>
          </div>

          {/* Inline Notification Toast inside Website */}
          {toastMsg && (
            <div className="sticky top-16 z-30 mx-4 sm:mx-8 mt-2 flex items-center justify-between gap-3 rounded-lg bg-[#231D1A] px-4 py-2.5 text-xs text-[#FAF7F2] shadow-lg">
              <span>{toastMsg}</span>
              <button
                type="button"
                onClick={() => setToastMsg(null)}
                className="font-mono-tech text-[10px] text-[#E6C7A3] hover:text-white cursor-pointer shrink-0"
              >
                OK
              </button>
            </div>
          )}

          {/* Hero Section */}
          <div data-cafe-sec="inicio" className="relative w-full h-[350px] sm:h-[420px] bg-[#2D221B] overflow-hidden">
            <img
              src={cafeHeroImg}
              alt="Interior luminoso de Casa Naranjo, obrador y café de especialidad en Oliva"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1A130F]/88 via-[#1A130F]/38 to-[#1A130F]/10"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-10 flex flex-col items-start gap-3 sm:gap-4 max-w-2xl">
              <p className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#F3D7BA]">
                Oliva · Desde 2019
              </p>
              <h3 className="text-2xl sm:text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#FAF7F2]">
                Pan de masa madre, café de especialidad y desayunos en Oliva.
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#F5EDE4]/90 max-w-[48ch]">
                Horneamos cada mañana con harinas molidas a la piedra y tostamos café en pequeños
                lotes para disfrutar sin prisa.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => jumpToCafeSection('carta')}
                  className="rounded-lg bg-[#FAF7F2] px-4 py-2.5 text-xs sm:text-[13px] font-bold text-[#231D1A] hover:bg-[#F3D7BA] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Ver carta de hoy
                </button>
                <button
                  type="button"
                  onClick={() =>
                    showToast('Reserva de mesa solicitada · Confirmamos al instante en el local.')
                  }
                  className="rounded-lg border border-white/35 bg-white/10 backdrop-blur-sm px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Reservar mesa
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Tabbed Menu Section */}
          <div data-cafe-sec="carta" className="px-5 sm:px-10 py-10 sm:py-12 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E6DED3]">
              <div className="space-y-1">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A65D2E]">
                  Carta diaria
                </p>
                <h4 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#231D1A]">
                  Lo que sale hoy del horno y la barra
                </h4>
              </div>

              <div className="flex items-center gap-5 border-b border-transparent">
                {CAFE_MENU_TABS.map((tab) => {
                  const active = menuTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMenuTab(tab.id)}
                      className={`relative pb-1.5 text-xs sm:text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        active ? 'text-[#231D1A]' : 'text-[#8A776A] hover:text-[#5C4E45]'
                      }`}
                    >
                      {tab.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#A65D2E]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-1">
              {CAFE_MENU[menuTab].map((item) => {
                const isAdded = reservedItems.includes(item.name);
                return (
                  <div
                    key={item.name}
                    className="flex items-start justify-between gap-4 py-4 border-b border-[#EAE2D8]"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#231D1A]">{item.name}</span>
                        {item.note && (
                          <span className="font-mono-tech text-[9px] uppercase tracking-[0.08em] text-[#A65D2E]">
                            · {item.note}
                          </span>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed text-[#6E5F54]">{item.desc}</p>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="font-mono-tech text-xs sm:text-[13px] font-semibold text-[#231D1A]">
                        {item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleItem(item.name)}
                        className={`text-[10px] font-mono-tech uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                          isAdded
                            ? 'text-[#A65D2E] font-bold'
                            : 'text-[#8A776A] hover:text-[#231D1A]'
                        }`}
                      >
                        {isAdded ? '✓ Añadido' : '+ Encargar'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Editorial Story & Photography Grid */}
          <div
            data-cafe-sec="obrador"
            className="px-5 sm:px-10 py-10 sm:py-12 bg-[#F3ECE2] border-y border-[#E6DED3]"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="md:col-span-5 space-y-3.5">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A65D2E]">
                  El obrador
                </p>
                <h4 className="text-2xl sm:text-[1.7rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#231D1A]">
                  Horneamos cada mañana desde las 6:00
                </h4>
                <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#5C4E45]">
                  Trabajamos con fermentación lenta de 24 horas, aceite de oliva virgen extra y
                  cítricos recogidos en huertos cercanos. Sin prisas, sin aditivos y con un café
                  hecho con cariño.
                </p>
                <p className="text-xs leading-relaxed text-[#7B6B5F]">
                  Si buscas una hogaza entera para el fin de semana, puedes encargárnosla antes de
                  las 13:00 y la tienes lista en el mostrador.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      showToast('Encargos de pan disponibles hasta las 13:00 en el 962 00 41 28.')
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A65D2E] hover:text-[#231D1A] transition-colors cursor-pointer"
                  >
                    <span>Encargar pan por WhatsApp</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-7 grid grid-cols-1 min-[420px]:grid-cols-2 gap-3.5">
                <div className="overflow-hidden rounded-xl bg-[#E3D8C8] aspect-[4/3]">
                  <img
                    src={cafePastryImg}
                    alt="Desayuno con tostadas de masa madre, croissants recién horneados y dos cafés con leche"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl bg-[#E3D8C8] aspect-[4/3]">
                  <img
                    src={cafeCornerImg}
                    alt="Rincón luminoso con mesas de mármol y sillas de roble en Casa Naranjo"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Location, Hours & Footer */}
          <div
            data-cafe-sec="horario"
            className="px-5 sm:px-10 py-9 sm:py-10 bg-[#231D1A] text-[#FAF7F2]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-7 border-b border-white/12">
              <div className="space-y-1.5">
                <span className="text-base font-extrabold tracking-[-0.02em] text-[#FAF7F2]">
                  Casa Naranjo
                </span>
                <p className="text-xs leading-relaxed text-[#CFC3B7]">
                  Obrador artesanal y café de especialidad en el centro de Oliva.
                </p>
              </div>

              <div className="space-y-2 text-xs text-[#E4D9CE]">
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#E6B083] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>C/ de la Pau, 14 · 46780 Oliva, Valencia</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#E6B083] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p>Mar – Dom · 07:30 – 14:30</p>
                    <p className="text-[#AFA092]">Lunes cerrado por descanso</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:items-end justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => showToast('WhatsApp del obrador: +34 600 00 41 28')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#A65D2E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#BC6B36] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Escribir por WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => showToast('Teléfono directo: +34 962 00 41 28')}
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-[#DFD3C6] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>962 00 41 28</span>
                </button>
              </div>
            </div>

            <div className="pt-5 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[#9F8F81]">
              <span>© 2025 Casa Naranjo · Oliva</span>
              <span>@casanaranjo.oliva</span>
            </div>
          </div>
        </div>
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
        : 'Opción B: Ya tengo hosting y dominio. (0€/mes)';

    setSubmitting(true);
    try {
      await submitWeb3Form({
        subject: `[Convocatoria La Safor] ${businessName.trim()} (${locality})`,
        name: fullName.trim(),
        email: isEmail ? contactVal : CONTACT_INFO.publicEmail,
        phone: contactVal,
        projectType: `${optionLabel} · ${AVAILABILITY_SLOTS[selectedSlot].label}`,
        preferredChannel: isEmail ? 'Email' : 'WhatsApp',
        sourcePage: 'Convocatoria Local (/tuwebrapido)',
        message: [
          `Nombre y apellido: ${fullName.trim()}`,
          `Nombre del negocio: ${businessName.trim()}`,
          `Localidad: ${locality}`,
          `WhatsApp o Email: ${contactVal}`,
          `Instagram / Google Maps / Web actual: ${socialOrWebUrl.trim() || '-'}`,
          `Opción de acuerdo preferida: ${optionLabel}`,
          `Plaza seleccionada: ${AVAILABILITY_SLOTS[selectedSlot].label}`,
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

      {/* Dedicated Promo Top Bar */}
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

          <p className="font-mono-tech text-[10px] sm:text-[11px] font-medium tracking-[0.08em] text-[#FFEC66] whitespace-nowrap truncate max-w-[70%] sm:max-w-none">
            CONVOCATORIA LOCAL · 5 PLAZAS · OLIVA, PILES, GANDÍA, BELLREGUARD, MIRAMAR, DAIMUS,
            PEGO.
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
          {/* HERO (COPY CENTRADO ARRIBA + PROTOTIPO NAVEGADOR ABAJO)           */}
          {/* ================================================================= */}
          <section
            id="promo-hero"
            className="relative flex flex-col items-center justify-center text-center gap-12 sm:gap-16 pt-10 sm:pt-14 pb-20 sm:pb-28"
          >
            <ThreadNode active={activeChapter === 0} />

            {/* Centered Spacious Hero Copy on Top */}
            <div className="max-w-4xl mx-auto flex flex-col items-center space-y-6">
              <p className="story-reveal font-mono-tech text-xs sm:text-sm font-medium tracking-[0.2em] text-[#FFEC66]">
                · EDICIÓN LIMITADA ·
              </p>

              <h1 className="story-reveal display-headline text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold text-white leading-[1.03] max-w-[18ch]">
                Diseño la web de tu negocio a costo casi cero.
              </h1>

              <p className="story-reveal text-base sm:text-lg lg:text-[1.15rem] leading-relaxed text-white/82 max-w-[66ch] space-y-3">
                <span className="block">
                  Abro 5 plazas para negocios locales de OLIVA, PILES, GANDÍA, BELLREGUARD, MIRAMAR,
                  DAIMUS, PEGO. Yo sumo el diseño de tu web hecho a medida; tú solo cubres lo básico
                  (hosting y el dominio de tu web).
                </span>
                <span className="block text-white/74">
                  Yo te ayudo con el diseño de una web profesional y funcional, tu me ayudas
                  permitiéndome crecer como diseñador.
                </span>
              </p>

              <div className="story-reveal flex flex-col items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('postular')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFEC66] px-7 py-4 text-sm sm:text-base font-extrabold text-[#141218] shadow-[0_18px_44px_-12px_rgba(255,236,102,0.48)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <span>Solicitar una de las 5 plazas →</span>
                </button>
                <p className="font-mono-tech text-[11px] sm:text-xs text-white/62">
                  +10 años de experiencia · Hablas directamente conmigo · Contrato formal
                </p>
              </div>
            </div>

            {/* Realistic Scrollable Browser Prototype Below */}
            <div className="story-reveal w-full">
              <LocalBusinessInteractiveMockup />
            </div>
          </section>

          {/* ================================================================= */}
          {/* RESUMEN DEL ACUERDO (DOS OPCIONES)                                */}
          {/* ================================================================= */}
          <section id="promo-acuerdo" className="relative py-16 sm:py-24 border-t border-white/10">
            <ThreadNode active={activeChapter === 1} />

            <div className="space-y-8">
              <div className="story-reveal space-y-2.5 max-w-3xl">
                <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#FFEC66]">
                  · DOS OPCIONES ·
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
                            <p className="font-mono-tech text-xs font-semibold tracking-[0.06em] text-[#FFEC66]">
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
                          <span>{option.ctaLabel}</span>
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
                  5 plazas disponibles!
                </h2>
                <p className="text-base leading-relaxed text-white/80">
                  Esto no es un sorteo al azar: reviso personalmente cada solicitud para elegir 5
                  negocios locales con los que pueda construir un buen resultado en una web,
                  especialmente aquellos que se vieron afectados por la DANA.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {AVAILABILITY_SLOTS.map((slot, idx) => {
                  const active = selectedSlot === idx;
                  return (
                    <button
                      key={slot.code}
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
                        {slot.code}
                      </span>
                      <span className="text-sm font-bold text-white leading-snug">
                        {slot.label}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-white/65">
                        <span>{slot.action}</span>
                        <ArrowDown className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* TRANSPARENCIA                                                     */}
          {/* ================================================================= */}
          <section id="promo-motivo" className="relative py-16 sm:py-24 border-t border-white/10">
            <ThreadNode active={activeChapter === 3} />

            <div className="space-y-8">
              <div className="story-reveal space-y-2.5 max-w-3xl">
                <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                  TRANSPARENCIA
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  ¿Por qué el coste es tan bajo?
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
          {/* ALCANCE DEL PROYECTO                                              */}
          {/* ================================================================= */}
          <section id="promo-alcance" className="relative py-16 sm:py-24 border-t border-white/10">
            <ThreadNode active={activeChapter === 4} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="story-reveal lg:col-span-5 space-y-3">
                <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                  ALCANCE DEL PROYECTO
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl font-extrabold text-white">
                  Lo justo para que funcione en tu negocio
                </h2>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SCOPE_ITEMS.map((item) => (
                  <div
                    key={item.num}
                    className="story-reveal rounded-2xl border border-white/10 bg-white/[0.04] p-5 space-y-3 backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold text-[#FFEC66]">
                        {item.num}
                      </span>
                      <Check className="h-4 w-4 text-[#4EC97A]" aria-hidden="true" />
                    </div>
                    <p className="text-sm leading-relaxed text-white/85">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================= */}
          {/* PROCESO SIMPLE                                                    */}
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
          {/* FORMULARIO: TEXTO ARRIBA + FORMULARIO ABAJO                       */}
          {/* ================================================================= */}
          <section id="postular" className="relative py-16 sm:py-24 border-t border-white/10">
            <ThreadNode active={activeChapter === 6} />

            <div className="max-w-3xl mx-auto space-y-8">
              {/* Text & Option Selector on Top */}
              <div className="story-reveal text-center space-y-4">
                <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[#FFEC66]">
                  CONVOCATORIA ABIERTA
                </p>
                <h2 className="display-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                  Postula tu negocio
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-white/80 max-w-[56ch] mx-auto">
                  Cuéntame brevemente qué haces. Si tu negocio encaja con una de las 5 plazas, te
                  escribo para coordinar una llamada rápida y arrancar.
                </p>

                {/* Active Option Selector */}
                <div className="mt-6 rounded-2xl border border-[#8652A8]/45 bg-[#1B1824]/95 p-5 text-left sm:text-center space-y-3.5 max-w-xl mx-auto">
                  <div className="space-y-1">
                    <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#FFEC66]">
                      OPCIÓN SELECCIONADA
                    </p>
                    <p className="text-sm sm:text-base font-bold text-white">
                      {selectedOption === 'no-hosting'
                        ? 'Opción A: No tengo hosting (15€ / mes)'
                        : 'Opción B: Ya tengo hosting y dominio. (0€ / mes)'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {AGREEMENT_OPTIONS.map((opt) => {
                      const active = selectedOption === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedOption(opt.id)}
                          className="rounded-lg px-3 py-2 font-mono-tech text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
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

              {/* Application Form Below */}
              <div className="story-reveal">
                <div className="rounded-[24px] border border-white/12 bg-[#1B1824]/95 p-6 sm:p-8 lg:p-10 shadow-[0_32px_72px_-20px_rgba(0,0,0,0.85)]">
                  {submitted ? (
                    <div className="py-4 space-y-5 text-center">
                      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#663785] text-[#FFEC66]">
                        <Check className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                        Solicitud recibida
                      </h3>
                      <p className="text-base leading-relaxed text-white/85 max-w-[54ch] mx-auto">
                        ¡Gracias por postularte! Ya recibí los datos de tu negocio. Voy a revisar tu
                        solicitud y te escribo personalmente en unos días para confirmarte si entras
                        en una de las 5 plazas.
                      </p>
                      <div className="pt-2 flex flex-wrap justify-center gap-3">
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
