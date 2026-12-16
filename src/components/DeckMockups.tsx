import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Columns2,
  FileText,
  Globe,
  Layers,
  LayoutGrid,
  Lock,
  MousePointer2,
  Play,
  SlidersHorizontal,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';

/* BEAT 01: Interactive Layered Studio Stack for Portada */
export function HeroDeckVisualStack({
  onJumpToCase,
}: {
  onJumpToCase: (targetId: string) => void;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[460px] select-none">
      {/* Ambient Radial Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(circle at 60% 40%, rgba(134,82,168,0.55), rgba(255,236,102,0.16) 55%, transparent 75%)',
        }}
      />

      {/* Back Stacked Card (Editorial Brand Spec) */}
      <div className="hidden sm:block absolute -top-5 -right-4 w-[76%] rounded-2xl border border-white/10 bg-[#1B1824]/90 p-4 shadow-2xl rotate-[3deg] opacity-80">
        <div className="flex items-center justify-between font-mono-tech text-[9px] text-white/55 mb-2">
          <span>DESIGN SYSTEM</span>
          <span className="text-[#FFEC66]">TOKENS + IA</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          <span className="h-5 rounded bg-[#663785]" />
          <span className="h-5 rounded bg-[#8652A8]" />
          <span className="h-5 rounded bg-[#FFEC66]" />
          <span className="h-5 rounded bg-white/15" />
        </div>
      </div>

      {/* Main Front Visual Card */}
      <div className="relative rounded-2xl border border-white/15 bg-[#16151A]/95 p-4 sm:p-5 shadow-[0_30px_70px_-18px_rgba(0,0,0,0.8)] backdrop-blur-md space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#F26363]" />
            <span className="h-2 w-2 rounded-full bg-[#F5BD4F]" />
            <span className="h-2 w-2 rounded-full bg-[#4EC97A]" />
          </div>
          <span className="font-mono-tech text-[10px] text-white/60">
            ericknavarrete.com/deck
          </span>
        </div>

        {/* Mini Interactive Case Thumbnails */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onJumpToCase('deck-beat-06')}
            className="group text-left rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFEC66]/50 cursor-pointer"
          >
            <span className="font-mono-tech text-[9px] text-[#FFEC66]">01 · SAAS B2B</span>
            <p className="mt-1 text-xs font-bold text-white">DocPath Suite</p>
            <p className="mt-0.5 text-[10px] text-white/55">-50% tiempo de iteración</p>
          </button>

          <button
            type="button"
            onClick={() => onJumpToCase('deck-beat-10')}
            className="group text-left rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFEC66]/50 cursor-pointer"
          >
            <span className="font-mono-tech text-[9px] text-[#F4D58D]">02 · BRANDING</span>
            <p className="mt-1 text-xs font-bold text-white">ZRSOC School</p>
            <p className="mt-0.5 text-[10px] text-white/55">Web &amp; sistema editorial</p>
          </button>

          <button
            type="button"
            onClick={() => onJumpToCase('deck-beat-12')}
            className="group text-left rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFEC66]/50 cursor-pointer"
          >
            <span className="font-mono-tech text-[9px] text-[#B892D6]">03 · COMUNIDAD</span>
            <p className="mt-1 text-xs font-bold text-white">Sergio Noguerón</p>
            <p className="mt-0.5 text-[10px] text-white/55">Web, libro y aula</p>
          </button>

          <button
            type="button"
            onClick={() => onJumpToCase('deck-beat-14')}
            className="group text-left rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFEC66]/50 cursor-pointer"
          >
            <span className="font-mono-tech text-[9px] text-[#4EC97A]">04 · STARTUP</span>
            <p className="mt-1 text-xs font-bold text-white">Bluni Events</p>
            <p className="mt-0.5 text-[10px] text-white/55">Producto desde cero</p>
          </button>
        </div>

        <div className="flex items-center justify-between pt-1 font-mono-tech text-[10px] text-white/55">
          <span>Desliza para recorrer el hilo</span>
          <span className="text-[#FFEC66]">4 casos reales ↓</span>
        </div>
      </div>
    </div>
  );
}

/* BEAT 05: Live Animated Process Wireframe Canvas */
export function ProcessLiveMockup({
  activeStep,
  reducedMotion = false,
}: {
  activeStep: number;
  reducedMotion?: boolean;
}) {
  const labels = [
    '01 · BRIEFING & OBJETIVOS',
    '02 · EXPLORACIÓN + IA',
    '03 · ITERACIÓN & REGLAS',
    '04 · SISTEMA LISTO PARA USAR',
  ];

  return (
    <BrowserChrome url="figma.com/workflow/sistema-erick" badge={labels[activeStep]}>
      <div className="relative p-5 min-h-[250px] bg-[#14131B] overflow-hidden flex flex-col justify-between">
        {/* Background Faint Figma Dot Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Animated Cursor Wandering & Designing */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-6 z-20 animate-cursor-design"
          >
            <div className="relative flex items-start gap-1">
              <MousePointer2
                className="h-4 w-4 text-[#FFEC66] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
                fill="#FFEC66"
              />
              <span className="rounded bg-[#663785] px-1.5 py-0.5 font-mono-tech text-[8px] font-bold text-white shadow">
                Erick
              </span>
            </div>
          </div>
        )}

        {/* Evolving Wireframe / System Visual */}
        <div
          key={activeStep}
          className="relative z-10 grid grid-cols-12 gap-3 animate-prototype-enter"
        >
          <div className="col-span-7 rounded-xl border border-dashed border-[#8652A8]/65 bg-[#1B1824]/90 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[9px] text-[#FFEC66]">
                {activeStep === 0
                  ? 'ENTENDIENDO PROBLEMA'
                  : activeStep === 1
                    ? 'PROTOTIPADO RÁPIDO'
                    : activeStep === 2
                      ? 'REGLAS & COMPONENTES'
                      : 'HAND-OFF DOCUMENTADO'}
              </span>
            </div>
            <div className="space-y-1.5">
              <div
                className="h-2.5 rounded transition-all duration-300"
                style={{
                  width: activeStep >= 1 ? '85%' : '52%',
                  backgroundColor: activeStep >= 2 ? '#FFFFFF' : 'rgba(255,255,255,0.28)',
                }}
              />
              <div
                className="h-2 rounded transition-all duration-300"
                style={{
                  width: activeStep >= 2 ? '68%' : '38%',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                }}
              />
            </div>
            <div className="pt-2 flex items-center gap-2">
              <span
                className="rounded-lg px-2.5 py-1 text-[10px] font-bold transition-all"
                style={{
                  backgroundColor: activeStep >= 1 ? '#FFEC66' : 'rgba(255,255,255,0.1)',
                  color: activeStep >= 1 ? '#141218' : 'rgba(255,255,255,0.6)',
                }}
              >
                {activeStep >= 3 ? 'Publicado ✓' : 'Validar idea'}
              </span>
            </div>
          </div>

          <div className="col-span-5 rounded-xl border border-white/10 bg-white/[0.04] p-3 flex flex-col justify-between space-y-2">
            <span className="font-mono-tech text-[9px] text-white/55">CHECKLIST</span>
            {[0, 1, 2, 3].map((stepIdx) => {
              const done = stepIdx <= activeStep;
              return (
                <div key={stepIdx} className="flex items-center gap-2 text-[10px]">
                  <span
                    className="h-3.5 w-3.5 rounded flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: done ? '#4EC97A' : 'rgba(255,255,255,0.08)',
                      color: done ? '#0B0B10' : 'transparent',
                    }}
                  >
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  <span className={done ? 'text-white font-medium' : 'text-white/40'}>
                    Paso 0{stepIdx + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Indicator */}
        <div className="relative z-10 mt-4 pt-3 border-t border-white/10 grid grid-cols-4 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-1 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: i <= activeStep ? '#FFEC66' : 'rgba(255,255,255,0.14)',
              }}
            />
          ))}
        </div>
      </div>
    </BrowserChrome>
  );
}

function BrowserChrome({
  url,
  badge,
  children,
}: {
  url: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl overflow-hidden border border-[#2D2A37] bg-[#16151A] text-white shadow-[0_28px_64px_-18px_rgba(20,18,24,0.42)]">
      {/* macOS Title & URL Bar */}
      <div className="px-3.5 py-2.5 bg-[#111015] border-b border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F26363]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F5BD4F]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#4EC97A]" />
        </div>
        <div className="flex-1 min-w-0 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.06] border border-white/10 px-3 py-1 font-mono-tech text-[11px] text-white/75 truncate max-w-full">
            <Lock className="h-2.5 w-2.5 text-[#4EC97A] shrink-0" aria-hidden="true" />
            <span className="truncate">{url}</span>
          </span>
        </div>
        {badge ? (
          <span className="hidden sm:inline font-mono-tech text-[10px] tracking-[0.08em] text-[#FFEC66] shrink-0">
            {badge}
          </span>
        ) : (
          <span className="w-8 shrink-0" aria-hidden="true" />
        )}
      </div>
      {children}
    </div>
  );
}

/* SLIDE 06: DocPath Design System Browser (`suite.docpath.com`) */
export function DocpathSystemBrowser() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['1 · Tokens', '2 · Botones', '3 · Acceso', '4 · Tablas', '5 · Flujos'];

  return (
    <BrowserChrome url="suite.docpath.com/design-system" badge="FIGMA · TOKENS">
      <div className="p-4 sm:p-5 space-y-4">
        {/* Clickable Tabs 1-5 */}
        <div role="tablist" aria-label="DocPath Design System" className="grid grid-cols-5 gap-1.5">
          {tabs.map((tab, idx) => {
            const active = activeTab === idx;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(idx)}
                className="rounded-lg px-2 py-1.5 font-mono-tech text-[10px] font-medium whitespace-nowrap truncate transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? '#663785' : 'rgba(255,255,255,0.05)',
                  color: active ? '#FFEC66' : 'rgba(255,255,255,0.68)',
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Interactive Token & Button States Matrix */}
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-7 rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] text-[#FFEC66]">
                {activeTab === 1
                  ? 'BUTTONS · INTERACTIVE STATES'
                  : activeTab === 2
                    ? 'AUTH FLOW · PODIUM SSO'
                    : activeTab === 3
                      ? 'DATA TABLES · CCM SUITE'
                      : activeTab === 4
                        ? 'WORKFLOWS · B2B HAND-OFF'
                        : 'CORE TOKENS · BUTTON MATRIX'}
              </span>
              <span className="font-mono-tech text-[9px] text-white/45">v2.4</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-[#26378A] px-2.5 py-2 text-center">
                <span className="block text-[10px] font-bold text-white">Primary</span>
                <span className="block font-mono-tech text-[8px] text-white/65">#26378A</span>
              </div>
              <div className="rounded-lg bg-[#663785] px-2.5 py-2 text-center ring-1 ring-[#FFEC66]/70">
                <span className="block text-[10px] font-bold text-[#FFEC66]">Accent</span>
                <span className="block font-mono-tech text-[8px] text-white/75">#663785</span>
              </div>
              <div className="rounded-lg bg-white/[0.06] px-2.5 py-2 text-center border border-white/10">
                <span className="block text-[10px] font-semibold text-white/40">Disable</span>
                <span className="block font-mono-tech text-[8px] text-white/35">40%</span>
              </div>
            </div>

            <div className="space-y-1.5 pt-1 border-t border-white/10 font-mono-tech text-[10px]">
              <div className="flex items-center justify-between text-white/80">
                <span>--radius-control</span>
                <span className="text-[#FFEC66]">8px</span>
              </div>
              <div className="flex items-center justify-between text-white/80">
                <span>--space-grid</span>
                <span className="text-[#4EC97A]">8pt / 16px</span>
              </div>
            </div>
          </div>

          {/* Access Flow Card */}
          <div className="col-span-5 rounded-xl bg-[#1C1A24] border border-white/10 p-3.5 flex flex-col justify-between space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[9px] text-white/60">ACCESS FLOW</span>
              <Lock className="h-3 w-3 text-[#FFEC66]" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <div className="h-6 rounded-md bg-white/[0.06] border border-white/10 px-2 flex items-center font-mono-tech text-[9px] text-white/60">
                user@bank-enterprise.com
              </div>
              <div className="h-6 rounded-md bg-white/[0.06] border border-white/10 px-2 flex items-center font-mono-tech text-[9px] text-white/45">
                ••••••••••••
              </div>
            </div>
            <div className="rounded-md bg-[#26378A] py-1.5 text-center text-[10px] font-bold text-white">
              Entrar a Suite →
            </div>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* SLIDE 07: DocPath Before vs. After Login Comparator */
export function DocpathBeforeAfterLogin() {
  const [view, setView] = useState<'after' | 'before' | 'split'>('split');
  const [splitPct, setSplitPct] = useState(48);

  return (
    <BrowserChrome url="podium.docpath.com/login" badge="ANTES VS. DESPUÉS">
      <div className="p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 rounded-lg bg-white/[0.05] p-1 font-mono-tech text-[10px]">
            <button
              type="button"
              onClick={() => {
                setView('before');
                setSplitPct(92);
              }}
              className="rounded-md px-2.5 py-1 transition-colors cursor-pointer"
              style={{
                backgroundColor: view === 'before' ? '#3B3646' : 'transparent',
                color: view === 'before' ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
              }}
            >
              Antes (Legacy)
            </button>
            <button
              type="button"
              onClick={() => {
                setView('split');
                setSplitPct(48);
              }}
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition-colors cursor-pointer"
              style={{
                backgroundColor: view === 'split' ? '#663785' : 'transparent',
                color: view === 'split' ? '#FFEC66' : 'rgba(255,255,255,0.65)',
              }}
            >
              <Columns2 className="h-3 w-3" aria-hidden="true" />
              <span>Comparar</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setView('after');
                setSplitPct(8);
              }}
              className="rounded-md px-2.5 py-1 transition-colors cursor-pointer"
              style={{
                backgroundColor: view === 'after' ? '#26378A' : 'transparent',
                color: view === 'after' ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
              }}
            >
              Después (System)
            </button>
          </div>
          <span className="font-mono-tech text-[10px] text-[#4EC97A]">-50% iteración</span>
        </div>

        {/* Visual Comparator Stage */}
        <div className="relative h-56 sm:h-60 rounded-xl overflow-hidden border border-white/10 select-none">
          {/* AFTER (Full underlying modern SaaS Login) */}
          <div className="absolute inset-0 bg-[#181B2C] p-4 grid grid-cols-12 gap-3 items-center">
            <div className="col-span-5 h-full rounded-lg bg-gradient-to-br from-[#26378A] to-[#663785] p-3 flex flex-col justify-between">
              <span className="font-mono-tech text-[9px] text-[#FFEC66]">SUITE CCM / CLM</span>
              <p className="text-xs font-bold leading-snug text-white">
                Gestión documental unificada para +20 países.
              </p>
              <span className="font-mono-tech text-[8px] text-white/70">Design System v2</span>
            </div>
            <div className="col-span-7 rounded-lg bg-white p-3.5 text-[#1B1824] space-y-2.5 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold">Iniciar sesión</span>
                <span className="font-mono-tech text-[8px] text-[#663785]">SSO READY</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-6 rounded border border-[#D7D5DF] bg-[#F8F7FA] px-2 flex items-center text-[9px] text-[#5B5768]">
                  equipo@empresa.com
                </div>
                <div className="h-6 rounded border border-[#D7D5DF] bg-[#F8F7FA] px-2 flex items-center text-[9px] text-[#5B5768]">
                  ••••••••••
                </div>
              </div>
              <div className="rounded bg-[#26378A] py-1.5 text-center text-[10px] font-bold text-white">
                Acceder a Podium →
              </div>
            </div>
          </div>

          {/* BEFORE (Clipped Legacy Cluttered Login) */}
          <div
            className="absolute inset-0 bg-[#D6DCE2] text-[#2F3540] p-4 flex flex-col justify-between transition-[clip-path] duration-200"
            style={{
              clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
            }}
          >
            <div className="flex items-center justify-between border-b border-[#A7B0BA] pb-2">
              <span className="text-[11px] font-bold text-[#1F3A5F]">Podium v4 · Portal Web</span>
              <span className="text-[9px] bg-[#BFC7D0] px-1.5 py-0.5 font-mono-tech">LEGACY 2012</span>
            </div>
            <div className="mx-auto w-full max-w-[230px] border-2 border-[#99A3AE] bg-[#EEF1F4] p-3 space-y-2">
              <p className="text-[10px] font-bold uppercase text-[#4B5563]">Login Usuario</p>
              <div className="h-5 border border-[#8E99A4] bg-white px-1.5 text-[9px] flex items-center">
                ID_USR
              </div>
              <div className="h-5 border border-[#8E99A4] bg-white px-1.5 text-[9px] flex items-center">
                PASS
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[8px] underline">¿Ayuda?</span>
                <span className="border border-[#4B5563] bg-[#CBD2D9] px-2.5 py-0.5 text-[9px] font-bold">
                  Enviar
                </span>
              </div>
            </div>
            <span className="font-mono-tech text-[9px] text-[#525D6A]">
              Sin jerarquía ni componentes unificados
            </span>
          </div>

          {/* Divider Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#FFEC66] shadow-[0_0_12px_rgba(255,236,102,0.85)]"
            style={{ left: `${splitPct}%` }}
          />
        </div>

        {/* Range Slider for smooth dragging */}
        <div className="flex items-center gap-3 font-mono-tech text-[10px] text-white/60">
          <span>Antes</span>
          <input
            type="range"
            min={0}
            max={100}
            value={splitPct}
            aria-label="Comparador Antes y Después"
            onChange={(e) => {
              setView('split');
              setSplitPct(Number(e.target.value));
            }}
            className="flex-1 accent-[#FFEC66] cursor-pointer"
          />
          <span className="text-[#FFEC66]">Después</span>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* SLIDE 08: DocPath Identity & Modular Tokens */
export function DocpathIdentityTokens() {
  const swatches = [
    { name: 'Navy Core', hex: '#1B2A59' },
    { name: 'Royal SaaS', hex: '#26378A' },
    { name: 'Violet Focus', hex: '#663785' },
    { name: 'Highlight', hex: '#FFEC66', darkText: true },
  ];

  return (
    <BrowserChrome url="tokens.docpath.com/brand-system" badge="DESDE 1992 → SAAS">
      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {swatches.map((s) => (
            <div key={s.hex} className="rounded-xl overflow-hidden border border-white/10">
              <div className="h-12" style={{ backgroundColor: s.hex }} />
              <div className="p-2 bg-white/[0.04]">
                <p className="text-[10px] font-bold text-white truncate">{s.name}</p>
                <p className="font-mono-tech text-[9px] text-white/55">{s.hex}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-7 rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-2">
            <span className="font-mono-tech text-[9px] text-[#FFEC66]">TIPOGRAFÍA · ESCALA</span>
            <p className="text-base font-extrabold tracking-tight text-white">
              Encode Sans · Arquitectura UI
            </p>
            <p className="font-mono-tech text-[11px] text-white/70">
              DM Mono · Tokens · Métricas B2B
            </p>
          </div>
          <div className="col-span-5 rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1.5">
            <span className="font-mono-tech text-[9px] text-white/60">MÓDULOS</span>
            <div className="space-y-1 font-mono-tech text-[10px] text-white/85">
              <div className="flex justify-between">
                <span>Docs Corp</span>
                <span className="text-[#4EC97A]">✓</span>
              </div>
              <div className="flex justify-between">
                <span>Social Kit</span>
                <span className="text-[#4EC97A]">✓</span>
              </div>
              <div className="flex justify-between">
                <span>UI Specs</span>
                <span className="text-[#4EC97A]">✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* SLIDE 09: DocPath Commercial Assets Gallery */
export function DocpathCommercialGallery() {
  const [selected, setSelected] = useState<'sales' | 'web' | 'campaigns'>('sales');

  return (
    <BrowserChrome url="hubspot.docpath.com/commercial-kit" badge="B2B + IA GENERATIVA">
      <div className="p-4 sm:p-5 space-y-3.5">
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: 'sales', label: 'Decks & Brochures' },
            { id: 'web', label: 'Landings HubSpot' },
            { id: 'campaigns', label: 'Partners & Vídeos' },
          ].map((tab) => {
            const active = selected === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelected(tab.id as 'sales' | 'web' | 'campaigns')}
                className="rounded-lg px-2.5 py-1.5 font-mono-tech text-[10px] font-medium transition-colors cursor-pointer truncate"
                style={{
                  backgroundColor: active ? '#663785' : 'rgba(255,255,255,0.05)',
                  color: active ? '#FFEC66' : 'rgba(255,255,255,0.68)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-12 gap-3 items-stretch">
          <div className="col-span-7 rounded-xl overflow-hidden border border-white/10 bg-[#101016] relative min-h-[168px]">
            <img
              src="/assets/aistudio/01_DocPath_f2335acd.jpeg"
              alt="Sistema visual y materiales comerciales B2B para DocPath"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center opacity-90"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-3">
              <span className="font-mono-tech text-[9px] text-[#FFEC66]">
                {selected === 'sales'
                  ? 'ONE-PAGERS · DECKS EJECUTIVOS'
                  : selected === 'web'
                    ? 'PLANTILLAS HUBSPOT · B2B'
                    : 'CAMPAÑAS MULTICANAL + IA'}
              </span>
            </div>
          </div>

          <div className="col-span-5 rounded-xl bg-white/[0.04] border border-white/10 p-3 flex flex-col justify-between space-y-2">
            {[
              { icon: FileText, label: 'Brochures técnicos' },
              { icon: Globe, label: 'Landings LATAM / EU' },
              { icon: Play, label: 'Vídeos de producto' },
              { icon: Sparkles, label: 'Visuales con IA' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-white/85"
                >
                  <Icon className="h-3 w-3 text-[#FFEC66] shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* SLIDE 10: ZRSOC Web Proposal & Brand System Browser */
export function ZrsocBrowserOverview() {
  const [channel, setChannel] = useState<'web' | 'editorial' | 'av'>('web');

  return (
    <BrowserChrome url="zrsoc.com" badge="IDENTIDAD & WEB">
      <div className="p-4 sm:p-5 space-y-3.5">
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: 'web', label: '01 · Sitio Web' },
            { id: 'editorial', label: '02 · Editorial' },
            { id: 'av', label: '03 · Audiovisual' },
          ].map((item) => {
            const active = channel === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setChannel(item.id as 'web' | 'editorial' | 'av')}
                className="rounded-lg px-2 py-1.5 font-mono-tech text-[10px] transition-colors cursor-pointer truncate"
                style={{
                  backgroundColor: active ? '#1F4B82' : 'rgba(255,255,255,0.05)',
                  color: active ? '#F4D58D' : 'rgba(255,255,255,0.68)',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          className="rounded-xl p-4 border border-white/10 space-y-3"
          style={{
            background:
              'linear-gradient(150deg, #102B4F 0%, #1F4B82 58%, #161822 100%)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#F4D58D]/70 bg-[#0D213B] font-mono-tech text-[10px] font-bold text-[#F4D58D]">
              ZR
            </span>
            <span className="font-mono-tech text-[9px] text-white/75">
              {channel === 'web'
                ? 'ECOSISTEMA DIGITAL'
                : channel === 'editorial'
                  ? 'LIBROS & MATERIAL FÍSICO'
                  : 'PIEZAS AUDIOVISUALES'}
            </span>
          </div>

          <p className="text-sm sm:text-base font-bold leading-snug text-white max-w-[30ch]">
            {channel === 'web'
              ? 'Legado de Zulma Reyo proyectado en una arquitectura web clara y humana.'
              : channel === 'editorial'
                ? 'Retículas editoriales, libros y guías con calidez tipográfica.'
                : 'Sistema de portadas, subtítulos y cápsulas para clases y archivos.'}
          </p>

          <div className="flex items-center gap-2 pt-1">
            {['#102B4F', '#245C96', '#F4D58D', '#FAF8F4'].map((hex) => (
              <span
                key={hex}
                className="h-3.5 w-3.5 rounded-full border border-white/25"
                style={{ backgroundColor: hex }}
              />
            ))}
            <span className="ml-auto font-mono-tech text-[10px] text-[#F4D58D]">zrsoc.com</span>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* SLIDE 11: ZRSOC Published Home & Design System Mockup */
export function ZrsocLiveHomeMockup() {
  return (
    <BrowserChrome url="zrsoc.com/home" badge="SISTEMA EN PRODUCCIÓN">
      <div className="p-4 sm:p-5 space-y-3">
        <div className="grid grid-cols-12 gap-3 items-stretch">
          <div className="col-span-8 rounded-xl overflow-hidden border border-white/10 min-h-[175px] relative">
            <img
              src="/assets/aistudio/02_ZRSOC_31dca381.jpeg"
              alt="Sitio web publicado zrsoc.com y ecosistema visual de Zulma Reyo School"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="col-span-4 rounded-xl bg-white/[0.04] border border-white/10 p-3 flex flex-col justify-between space-y-2">
            <span className="font-mono-tech text-[9px] text-[#F4D58D]">PLANTILLAS</span>
            <div className="space-y-1.5 text-[10px] text-white/85">
              <div className="rounded bg-white/[0.06] p-2 flex items-center gap-1.5">
                <LayoutGrid className="h-3 w-3 text-[#F4D58D] shrink-0" aria-hidden="true" />
                <span className="truncate">Retículas RRSS</span>
              </div>
              <div className="rounded bg-white/[0.06] p-2 flex items-center gap-1.5">
                <BookOpen className="h-3 w-3 text-[#F4D58D] shrink-0" aria-hidden="true" />
                <span className="truncate">Libros & Archivo</span>
              </div>
              <div className="rounded bg-white/[0.06] p-2 flex items-center gap-1.5">
                <Play className="h-3 w-3 text-[#F4D58D] shrink-0" aria-hidden="true" />
                <span className="truncate">Audiovisual</span>
              </div>
            </div>
            <span className="font-mono-tech text-[9px] text-[#4EC97A]">100% unificado</span>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* SLIDE 12: Sergio Noguerón (`sergionogueron.com/el-aula`) */
export function NogueronAulaBrowser() {
  const [section, setSection] = useState<'aula' | 'live' | 'library'>('aula');

  return (
    <BrowserChrome url="sergionogueron.com/el-aula" badge="LA ACADEMIA · ABBAGROW">
      <div className="p-4 sm:p-5 space-y-3.5">
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: 'aula', label: 'El Aula' },
            { id: 'live', label: 'Sala en Vivo' },
            { id: 'library', label: 'Biblioteca' },
          ].map((tab) => {
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id as 'aula' | 'live' | 'library')}
                className="rounded-lg px-2 py-1.5 font-mono-tech text-[10px] transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? '#663785' : 'rgba(255,255,255,0.05)',
                  color: active ? '#FFEC66' : 'rgba(255,255,255,0.7)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-8 rounded-xl bg-[#1D1B24] border border-white/10 p-3.5 space-y-2.5">
            <span className="font-mono-tech text-[9px] text-[#FFEC66]">
              {section === 'aula'
                ? 'ECOSISTEMA DE FORMACIÓN'
                : section === 'live'
                  ? 'SESIONES EN DIRECTO'
                  : 'BIBLIOTECA DE RECURSOS'}
            </span>
            <p className="text-xs sm:text-sm font-bold text-white leading-snug">
              {section === 'aula'
                ? 'La Academia: espacio ordenado para filosofía aplicada y debate.'
                : section === 'live'
                  ? 'Sala en vivo integrada con acceso directo para alumnos.'
                  : 'Guías, ensayos y grabaciones organizadas por temas.'}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-lg bg-white/[0.05] p-2 font-mono-tech text-[9px] text-white/75">
                <Users className="h-3 w-3 text-[#FFEC66] mb-1" aria-hidden="true" />
                Comunidad activa
              </div>
              <div className="rounded-lg bg-white/[0.05] p-2 font-mono-tech text-[9px] text-white/75">
                <BookOpen className="h-3 w-3 text-[#4EC97A] mb-1" aria-hidden="true" />
                Archivo digital
              </div>
            </div>
          </div>

          <div className="col-span-4 rounded-xl bg-[#FAF8F4] text-[#1D1B24] p-3 flex flex-col justify-between">
            <span className="font-mono-tech text-[8px] font-bold text-[#663785]">FILOSOFÍA</span>
            <p className="text-[11px] font-extrabold leading-tight">Sergio Noguerón</p>
            <span className="rounded bg-[#1D1B24] px-2 py-1 text-center font-mono-tech text-[8px] text-[#FFEC66]">
              Acceso Alumnos
            </span>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* SLIDE 13: Sergio Noguerón Multiformat Editorial Composition */
export function NogueronEditorialSuite() {
  return (
    <BrowserChrome url="sergionogueron.com/editorial" badge="WEB · LIBRO · RRSS">
      <div className="p-4 sm:p-5 grid grid-cols-12 gap-3 items-stretch">
        {/* Book Cover Card */}
        <div
          className="col-span-5 rounded-r-xl rounded-l-sm p-3.5 flex flex-col justify-between border-l-4 border-[#FFEC66] min-h-[180px]"
          style={{
            background: 'linear-gradient(145deg, #211D2D 0%, #141218 100%)',
          }}
        >
          <span className="font-mono-tech text-[8px] tracking-widest text-[#FFEC66]">
            EDICIÓN & GUÍA
          </span>
          <div className="space-y-1">
            <p className="text-sm font-extrabold leading-tight text-white">
              El Espacio Abierto
            </p>
            <p className="text-[10px] text-white/65">Sergio Noguerón</p>
          </div>
          <span className="font-mono-tech text-[8px] text-white/45">
            Universo editorial
          </span>
        </div>

        {/* Web + Banners + Social Preview */}
        <div className="col-span-7 flex flex-col gap-2.5">
          <div className="flex-1 rounded-xl overflow-hidden border border-white/10 relative min-h-[108px]">
            <img
              src="/assets/aistudio/03_Abbagrow_a4422247.jpeg"
              alt="Composición digital de web, libro y redes sociales para Sergio Noguerón"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-mono-tech text-[9px]">
            <div className="rounded-lg bg-white/[0.06] px-2 py-1.5 text-center text-white/85">
              Web 100%
            </div>
            <div className="rounded-lg bg-white/[0.06] px-2 py-1.5 text-center text-[#FFEC66]">
              Carruseles
            </div>
            <div className="rounded-lg bg-white/[0.06] px-2 py-1.5 text-center text-white/85">
              Banners
            </div>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* SLIDE 14: Bluni Figma Workspace (Components, Tokens & User Flow) */
export function BluniFigmaWorkspace() {
  const [layer, setLayer] = useState<'tokens' | 'components' | 'flow'>('components');

  return (
    <BrowserChrome url="figma.com/file/Bluni-Product-v1" badge="FIGMA · FASE CERO">
      <div className="p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 rounded-lg bg-white/[0.05] p-1 font-mono-tech text-[10px]">
            {[
              { id: 'components', label: 'Componentes' },
              { id: 'tokens', label: 'Tokens' },
              { id: 'flow', label: 'User Flow' },
            ].map((item) => {
              const active = layer === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLayer(item.id as 'tokens' | 'components' | 'flow')}
                  className="rounded-md px-2.5 py-1 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? '#663785' : 'transparent',
                    color: active ? '#FFEC66' : 'rgba(255,255,255,0.65)',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono-tech text-[9px] text-white/45">AR · MX · CL</span>
        </div>

        <div className="grid grid-cols-12 gap-3">
          {/* Left Figma Layers */}
          <div className="col-span-4 rounded-xl bg-[#111015] border border-white/10 p-3 space-y-1.5 font-mono-tech text-[10px]">
            {[
              { icon: Layers, name: 'EventCard / MD', active: layer === 'components' },
              { icon: SlidersHorizontal, name: 'Palette / Violet', active: layer === 'tokens' },
              { icon: Ticket, name: 'Checkout / 2-Step', active: layer === 'flow' },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.name}
                  className="flex items-center gap-1.5 rounded px-2 py-1.5"
                  style={{
                    backgroundColor: row.active ? 'rgba(102, 55, 133, 0.36)' : 'transparent',
                    color: row.active ? '#FFEC66' : 'rgba(255,255,255,0.6)',
                  }}
                >
                  <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">{row.name}</span>
                </div>
              );
            })}
          </div>

          {/* Canvas Preview */}
          <div className="col-span-8 rounded-xl bg-[#1D1A26] border border-dashed border-[#663785]/60 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[9px] text-[#FFEC66]">
                {layer === 'tokens'
                  ? 'BRAND + UI TOKENS'
                  : layer === 'flow'
                    ? 'EXPLORAR → TICKET → CHECKOUT'
                    : 'ATOMS & EVENT CARDS'}
              </span>
              <span className="font-mono-tech text-[9px] text-white/50">Auto-Layout</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/[0.06] border border-white/10 p-2.5 space-y-1.5">
                <div className="h-2 w-12 rounded bg-[#FFEC66]" />
                <p className="text-[11px] font-bold text-white">Festival Indie BA</p>
                <p className="font-mono-tech text-[9px] text-white/55">Sáb 21:00 · Tickets</p>
              </div>
              <div className="rounded-lg bg-[#663785]/40 border border-[#8652A8]/60 p-2.5 flex flex-col justify-between">
                <span className="font-mono-tech text-[9px] text-[#FFEC66]">CTA PRIMARIO</span>
                <div className="rounded bg-[#FFEC66] px-2 py-1 text-center text-[10px] font-bold text-[#141218]">
                  Comprar entrada
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* SLIDE 15: Bluni Dual Laptop + Mobile Platform Mockup */
export function BluniDualPlatformMockup() {
  const [selectedTicket, setSelectedTicket] = useState<'general' | 'vip'>('general');

  return (
    <BrowserChrome url="app.bluni.events/checkout" badge="MVP VALIDADO LATAM">
      <div className="p-4 sm:p-5 grid grid-cols-12 gap-3 items-end">
        {/* Desktop App View */}
        <div className="col-span-8 rounded-xl bg-[#1E1B28] border border-white/10 p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-4 rounded bg-[#663785] inline-flex items-center justify-center font-mono-tech text-[8px] font-bold text-[#FFEC66]">
                B
              </span>
              <span className="text-xs font-bold text-white">Bluni Tickets</span>
            </div>
            <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] text-[#4EC97A]">
              <Calendar className="h-2.5 w-2.5" aria-hidden="true" />
              <span>En vivo</span>
            </span>
          </div>

          <div className="space-y-1.5">
            {[
              { id: 'general', name: 'Entrada General · Fase 2', price: '$18 USD' },
              { id: 'vip', name: 'Acceso Backstage + Meet', price: '$42 USD' },
            ].map((tier) => {
              const active = selectedTicket === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTicket(tier.id as 'general' | 'vip')}
                  className="w-full rounded-lg px-2.5 py-2 flex items-center justify-between text-left border transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'rgba(102, 55, 133, 0.35)' : 'rgba(255,255,255,0.03)',
                    borderColor: active ? '#FFEC66' : 'rgba(255,255,255,0.1)',
                  }}
                >
                  <span className="text-[10px] font-semibold text-white truncate">{tier.name}</span>
                  <span className="font-mono-tech text-[10px] font-bold text-[#FFEC66] shrink-0">
                    {tier.price}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile QR Pass View */}
        <div className="col-span-4 rounded-[18px] border-2 border-white/20 bg-[#111015] p-2.5 space-y-2 shadow-2xl">
          <div className="mx-auto h-1 w-6 rounded-full bg-white/25" aria-hidden="true" />
          <div className="rounded-lg bg-white p-2.5 text-[#141218] space-y-1.5 text-center">
            <span className="block font-mono-tech text-[8px] font-bold text-[#663785]">
              QR VALIDADO
            </span>
            <div className="mx-auto h-11 w-11 rounded border border-[#141218]/20 bg-[#F5F4F7] flex items-center justify-center">
              <Ticket className="h-5 w-5 text-[#663785]" aria-hidden="true" />
            </div>
            <div className="inline-flex items-center gap-1 font-mono-tech text-[8px] font-bold text-[#15803D]">
              <Check className="h-2.5 w-2.5" aria-hidden="true" />
              <span>{selectedTicket === 'vip' ? 'VIP PASS' : 'GENERAL'}</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-1 font-mono-tech text-[8px] text-white/60">
            <span>Checkout ágil</span>
            <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}
