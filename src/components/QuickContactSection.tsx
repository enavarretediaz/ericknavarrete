import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { CONTACT_INFO, type Lang, type PortfolioCopy } from '../data/portfolioData';
import { submitWeb3Form } from '../utils/submitWeb3Form';
import { FirstLayerRgpd, PrivacyCheckbox } from './PrivacyNoticeBox';

interface QuickContactSectionProps {
  lang: Lang;
  copy: PortfolioCopy['contact'];
}

export function QuickContactSection({ lang, copy }: QuickContactSectionProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [name, setName] = useState('');
  const [inquiryType, setInquiryType] = useState<'project' | 'team'>('project');
  const [need, setNeed] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [channel, setChannel] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [dataOpen, setDataOpen] = useState(false);
  const [botcheck, setBotcheck] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const percent = step * 25;
  const selectedTypeLabel =
    inquiryType === 'project' ? copy.step2.optionPrimary : copy.step2.optionSecondary;
  const selectedChannelLabel =
    copy.step4.channels.find((c) => c.id === channel)?.label || 'Email';

  const handleNext = () => {
    setErrorMsg(null);
    if (step === 1) {
      if (!name.trim()) {
        setErrorMsg(copy.step1.errorRequired);
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!need.trim()) {
        setErrorMsg(copy.step2.errorNeedRequired);
        return;
      }
      setStep(3);
      return;
    }
    if (step === 3) {
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
      if (!valid) {
        setErrorMsg(copy.step3.errorEmailInvalid);
        return;
      }
      setStep(4);
    }
  };

  const handleBack = () => {
    setErrorMsg(null);
    if (step > 1) {
      setStep((s) => (s - 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!privacyAccepted) {
      setErrorMsg(copy.step4.errorPrivacyRequired);
      return;
    }

    setSubmitting(true);
    try {
      await submitWeb3Form({
        subject: `[Portfolio Home] ${selectedTypeLabel} · ${name.trim()}`,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        projectType: selectedTypeLabel,
        preferredChannel: selectedChannelLabel,
        sourcePage: 'Home (/)',
        message: [
          `Tipo: ${selectedTypeLabel}`,
          `Proyecto / necesidad: ${need.trim()}`,
          `Teléfono: ${phone.trim() || '-'}`,
          `Canal preferido: ${selectedChannelLabel}`,
        ].join('\n'),
        botcheck,
      });
      setSubmitted(true);
    } catch {
      setErrorMsg(copy.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoSubject = `${selectedTypeLabel} · ${name.trim()}`;
  const mailtoBody = [
    `Nombre: ${name.trim()}`,
    `Tipo: ${selectedTypeLabel}`,
    `Proyecto / necesidad: ${need.trim()}`,
    `Email: ${email.trim()}`,
    `Teléfono: ${phone.trim() || '-'}`,
    `Canal preferido: ${selectedChannelLabel}`,
  ].join('\n');
  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    mailtoSubject
  )}&body=${encodeURIComponent(mailtoBody)}`;
  const whatsappHref = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hola Erick, ${mailtoSubject}\n\n${mailtoBody}`
  )}`;

  return (
    <section
      id="contacto"
      className="py-24 sm:py-28"
      style={{ borderTop: '1px solid var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column (Stroke-Free Depth Summary Box + Direct Links) */}
          <div data-scroll-focus="full" className="lg:col-span-5 flex flex-col">
            <p
              className="font-mono-tech text-xs font-medium tracking-wide mb-4"
              style={{ color: 'var(--accent-secondary)' }}
            >
              {copy.eyebrow}
            </p>

            <h2
              className="display-headline text-4xl sm:text-5xl font-extrabold mb-5 max-w-[14ch]"
              style={{ color: 'var(--text-primary)' }}
            >
              {copy.title}
            </h2>

            <p
              className="text-sm sm:text-base leading-relaxed mb-8 max-w-[44ch]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {copy.subtitle}
            </p>

            {/* Stroke-Free Depth Summary Card ("INCLUYE") */}
            <div className="depth-card-lg rounded-2xl p-6 mb-6">
              <p
                className="font-mono-tech text-[11px] font-medium tracking-[0.12em] mb-4"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {copy.includesTitle}
              </p>

              <ul className="space-y-3 mb-5">
                {copy.includesItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-secondary)' }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p
                className="pt-4 font-mono-tech text-[11px]"
                style={{
                  borderTop: '1px solid var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
              >
                {copy.includesFooter}
              </p>
            </div>

            {/* Direct Contact Links */}
            <div
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono-tech"
              style={{ color: 'var(--text-secondary)' }}
            >
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-secondary)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-secondary)]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp ↗</span>
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-secondary)]"
              >
                <span>Behance</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-secondary)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: 4-Step Wizard Card (Zero Outer Strokes, Pure Depth Elevation) */}
          <div data-scroll-focus="full" className="lg:col-span-7 relative">
            {/* Subtle Ambient Violet Halo Behind Wizard */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[32px] opacity-20 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 75% 25%, var(--accent) 0%, transparent 65%)',
              }}
            />

            <div className="depth-card-lg relative z-10 rounded-[26px] p-6 sm:p-9 lg:p-10">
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
                    className="text-2xl sm:text-3xl font-bold tracking-tight mb-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {copy.sentTitle}
                  </h3>
                  <p
                    className="text-sm sm:text-base leading-relaxed mb-7"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {copy.sentSubtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-contrast)',
                      }}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.openWhatsappBtn}</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="depth-subsurface inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.openMailBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setStep(1);
                        setName('');
                        setNeed('');
                        setEmail('');
                        setPhone('');
                        setChannel('');
                        setPrivacyAccepted(false);
                        setErrorMsg(null);
                      }}
                      className="depth-subsurface rounded-full px-5 py-3 text-sm font-medium cursor-pointer"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {copy.resetBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <input
                    type="checkbox"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    checked={Boolean(botcheck)}
                    onChange={(e) => setBotcheck(e.target.checked ? '1' : '')}
                    className="hidden"
                  />
                  {/* Step Header & Progress Bar */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between font-mono-tech text-xs mb-2.5">
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {copy.stepOf(step, 4)}
                      </span>
                      <span style={{ color: 'var(--accent-secondary)' }}>{percent}%</span>
                    </div>
                    <div
                      className="h-1.5 w-full overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--surface-elevated)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${percent}%`,
                          background:
                            'linear-gradient(90deg, var(--accent) 0%, var(--accent-secondary) 100%)',
                        }}
                      />
                    </div>
                  </div>

                  {/* STEP 1 */}
                  {step === 1 && (
                    <div>
                      <h3
                        className="text-2xl sm:text-[26px] font-bold tracking-tight mb-1.5"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {copy.step1.question}
                      </h3>
                      <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
                        {copy.step1.helper}
                      </p>

                      <label
                        htmlFor="wizard-name"
                        className="block text-xs font-semibold mb-2"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {copy.step1.label}
                      </label>
                      <input
                        id="wizard-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errorMsg) setErrorMsg(null);
                        }}
                        placeholder={copy.step1.placeholder}
                        className="w-full rounded-xl px-4 py-3.5 text-sm sm:text-base transition-colors"
                        style={{
                          backgroundColor: 'var(--bg)',
                          boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.35)',
                          color: 'var(--text-primary)',
                        }}
                        autoComplete="name"
                      />
                    </div>
                  )}

                  {/* STEP 2 */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <div>
                        <h3
                          className="text-2xl sm:text-[26px] font-bold tracking-tight mb-1.5"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {copy.step2.question}
                        </h3>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {copy.step2.helper}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setInquiryType('project')}
                          aria-pressed={inquiryType === 'project'}
                          className="rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer"
                          style={{
                            backgroundColor:
                              inquiryType === 'project'
                                ? 'var(--accent)'
                                : 'var(--surface-elevated)',
                            color:
                              inquiryType === 'project'
                                ? 'var(--accent-contrast)'
                                : 'var(--text-primary)',
                            boxShadow:
                              inquiryType === 'project'
                                ? '0 12px 24px -8px rgba(102, 55, 133, 0.7)'
                                : '0 8px 18px -8px rgba(0, 0, 0, 0.4)',
                          }}
                        >
                          {copy.step2.optionPrimary}
                        </button>
                        <button
                          type="button"
                          onClick={() => setInquiryType('team')}
                          aria-pressed={inquiryType === 'team'}
                          className="rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer"
                          style={{
                            backgroundColor:
                              inquiryType === 'team'
                                ? 'var(--accent)'
                                : 'var(--surface-elevated)',
                            color:
                              inquiryType === 'team'
                                ? 'var(--accent-contrast)'
                                : 'var(--text-primary)',
                            boxShadow:
                              inquiryType === 'team'
                                ? '0 12px 24px -8px rgba(102, 55, 133, 0.7)'
                                : '0 8px 18px -8px rgba(0, 0, 0, 0.4)',
                          }}
                        >
                          {copy.step2.optionSecondary}
                        </button>
                      </div>

                      <div>
                        <label
                          htmlFor="wizard-need"
                          className="block text-xs font-semibold mb-2"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {copy.step2.needLabel}
                        </label>
                        <textarea
                          id="wizard-need"
                          rows={3}
                          value={need}
                          onChange={(e) => {
                            setNeed(e.target.value);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          placeholder={copy.step2.needPlaceholder}
                          className="w-full rounded-xl px-4 py-3 text-sm resize-y"
                          style={{
                            backgroundColor: 'var(--bg)',
                            boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.35)',
                            color: 'var(--text-primary)',
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* STEP 3 */}
                  {step === 3 && (
                    <div className="space-y-5">
                      <div>
                        <h3
                          className="text-2xl sm:text-[26px] font-bold tracking-tight mb-1.5"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {copy.step3.question}
                        </h3>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {copy.step3.helper}
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="wizard-email"
                          className="block text-xs font-semibold mb-2"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {copy.step3.emailLabel}
                        </label>
                        <input
                          id="wizard-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          placeholder={copy.step3.emailPlaceholder}
                          className="w-full rounded-xl px-4 py-3.5 text-sm"
                          style={{
                            backgroundColor: 'var(--bg)',
                            boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.35)',
                            color: 'var(--text-primary)',
                          }}
                          autoComplete="email"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="wizard-phone"
                          className="block text-xs font-semibold mb-2"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {copy.step3.phoneLabel}
                        </label>
                        <input
                          id="wizard-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={copy.step3.phonePlaceholder}
                          className="w-full rounded-xl px-4 py-3.5 text-sm font-mono-tech"
                          style={{
                            backgroundColor: 'var(--bg)',
                            boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.35)',
                            color: 'var(--text-primary)',
                          }}
                          autoComplete="tel"
                        />
                      </div>
                    </div>
                  )}

                  {/* STEP 4 */}
                  {step === 4 && (
                    <div className="space-y-5">
                      <div>
                        <h3
                          className="text-2xl sm:text-[26px] font-bold tracking-tight mb-1.5"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {copy.step4.question}
                        </h3>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {copy.step4.helper}
                        </p>
                      </div>

                      <div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {copy.step4.channels.map((ch) => {
                            const selected = channel === ch.id;
                            return (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={() => setChannel(selected ? '' : ch.id)}
                                aria-pressed={selected}
                                className="rounded-xl px-3 py-2.5 text-xs font-semibold transition-all cursor-pointer"
                                style={{
                                  backgroundColor: selected
                                    ? 'var(--accent)'
                                    : 'var(--surface-elevated)',
                                  color: selected
                                    ? 'var(--accent-contrast)'
                                    : 'var(--text-primary)',
                                  boxShadow: selected
                                    ? '0 10px 22px -8px rgba(102, 55, 133, 0.7)'
                                    : '0 6px 14px -6px rgba(0, 0, 0, 0.4)',
                                }}
                              >
                                {ch.label}
                              </button>
                            );
                          })}
                        </div>
                        <p className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                          {copy.step4.channelNote}
                        </p>
                      </div>

                      <PrivacyCheckbox
                        lang={lang}
                        checked={privacyAccepted}
                        onChange={(checked) => {
                          setPrivacyAccepted(checked);
                          if (errorMsg) setErrorMsg(null);
                        }}
                        id="home-wizard-privacy"
                      />

                      <FirstLayerRgpd lang={lang} />
                    </div>
                  )}

                  {errorMsg && (
                    <p
                      role="alert"
                      className="mt-4 rounded-lg px-3.5 py-2.5 text-xs font-semibold"
                      style={{
                        backgroundColor: '#FFEC66',
                        color: '#212121',
                      }}
                    >
                      {errorMsg}
                    </p>
                  )}

                  {/* Wizard Action Row */}
                  <div className="mt-7 flex items-center justify-between gap-4">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="depth-subsurface inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium cursor-pointer"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.backBtn}</span>
                      </button>
                    ) : (
                      <span />
                    )}

                    {step < 4 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-contrast)',
                          boxShadow: '0 14px 28px -10px rgba(102, 55, 133, 0.75)',
                        }}
                      >
                        <span>{copy.nextBtn}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer disabled:opacity-65 disabled:cursor-wait"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-contrast)',
                          boxShadow: '0 14px 28px -10px rgba(102, 55, 133, 0.75)',
                        }}
                      >
                        <span>{submitting ? copy.sendingBtn : copy.submitBtn}</span>
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Bottom Expandable "Cómo tratamos tus datos ⌄" Accordion */}
                  <div
                    className="mt-8 pt-4"
                    style={{ borderTop: '1px solid var(--border-hairline)' }}
                  >
                    <button
                      type="button"
                      onClick={() => setDataOpen((o) => !o)}
                      aria-expanded={dataOpen}
                      className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer hover:opacity-85"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span>{copy.dataToggle}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          dataOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {dataOpen && <FirstLayerRgpd lang={lang} className="mt-2.5" />}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
