import { Link } from 'react-router-dom';
import { CONTACT_INFO, type Lang } from '../data/portfolioData';

interface PrivacyCheckboxProps {
  lang: Lang;
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
}

export function PrivacyCheckbox({ lang, checked, onChange, id }: PrivacyCheckboxProps) {
  const prefix =
    lang === 'en'
      ? 'I have read and accept the '
      : lang === 'ca'
        ? 'He llegit i accepte la '
        : 'He leído y acepto la ';
  const linkLabel =
    lang === 'en'
      ? 'Privacy Policy'
      : lang === 'ca'
        ? 'Política de Privacitat'
        : 'Política de Privacidad';

  return (
    <label
      htmlFor={id}
      className="depth-subsurface flex items-start gap-3 rounded-xl p-3.5 text-xs sm:text-sm cursor-pointer"
      style={{ color: 'var(--text-primary)' }}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        required
        className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent)] cursor-pointer"
      />
      <span>
        {prefix}
        <Link
          to="/politica-privacidad"
          onClick={(e) => e.stopPropagation()}
          className="font-semibold underline underline-offset-2 transition-colors hover:opacity-80"
          style={{ color: 'var(--accent-secondary)' }}
        >
          {linkLabel}
        </Link>
      </span>
    </label>
  );
}

interface FirstLayerRgpdProps {
  lang: Lang;
  className?: string;
}

export function FirstLayerRgpd({ lang, className = '' }: FirstLayerRgpdProps) {
  if (lang === 'en') {
    return (
      <p
        className={`text-[12px] leading-relaxed ${className}`}
        style={{ color: 'var(--text-muted)' }}
      >
        Data protection. Controller: Enrique Navarrete (Erick) / Z3620217E. Purpose: handle your
        inquiry, reply to your request, and prepare a quote where applicable. Legal basis: your
        consent upon submitting the form. Recipients: no data is shared with third parties unless
        legally required. Rights: access, rectification, erasure, restriction, objection, and
        portability by writing to{' '}
        <a
          href={`mailto:${CONTACT_INFO.publicEmail}`}
          className="underline underline-offset-2 hover:text-[var(--text-primary)]"
          style={{ color: 'var(--text-secondary)' }}
        >
          {CONTACT_INFO.publicEmail}
        </a>
        . More information in the{' '}
        <Link
          to="/politica-privacidad"
          className="underline underline-offset-2 font-medium hover:opacity-80"
          style={{ color: 'var(--accent-secondary)' }}
        >
          Privacy Policy
        </Link>
        .
      </p>
    );
  }

  if (lang === 'ca') {
    return (
      <p
        className={`text-[12px] leading-relaxed ${className}`}
        style={{ color: 'var(--text-muted)' }}
      >
        Protecció de dades. Responsable: Enrique Navarrete (Erick) / Z3620217E. Finalitat: atendre
        la teua consulta, respondre a la sol·licitud i elaborar, si escau, un pressupost.
        Legitimació: el teu consentiment en enviar el formulari. Destinataris: no se cedeixen dades a
        tercers llevat d’obligació legal. Drets: pots exercir els drets d’accés, rectificació,
        supressió, limitació, oposició i portabilitat escrivint a{' '}
        <a
          href={`mailto:${CONTACT_INFO.publicEmail}`}
          className="underline underline-offset-2 hover:text-[var(--text-primary)]"
          style={{ color: 'var(--text-secondary)' }}
        >
          {CONTACT_INFO.publicEmail}
        </a>
        . Més informació en la{' '}
        <Link
          to="/politica-privacidad"
          className="underline underline-offset-2 font-medium hover:opacity-80"
          style={{ color: 'var(--accent-secondary)' }}
        >
          Política de Privacitat
        </Link>
        .
      </p>
    );
  }

  return (
    <p
      className={`text-[12px] leading-relaxed ${className}`}
      style={{ color: 'var(--text-muted)' }}
    >
      Protección de datos. Responsable: Enrique Navarrete (Erick) / Z3620217E. Finalidad: atender tu
      consulta, responder a tu solicitud y elaborar, en su caso, un presupuesto. Legitimación: tu
      consentimiento al enviar el formulario. Destinatarios: no se ceden datos a terceros salvo
      obligación legal. Derechos: puedes ejercer los derechos de acceso, rectificación, supresión,
      limitación, oposición y portabilidad escribiendo a{' '}
      <a
        href={`mailto:${CONTACT_INFO.publicEmail}`}
        className="underline underline-offset-2 hover:text-[var(--text-primary)]"
        style={{ color: 'var(--text-secondary)' }}
      >
        {CONTACT_INFO.publicEmail}
      </a>
      . Más información en la{' '}
      <Link
        to="/politica-privacidad"
        className="underline underline-offset-2 font-medium hover:opacity-80"
        style={{ color: 'var(--accent-secondary)' }}
      >
        Política de Privacidad
      </Link>
      .
    </p>
  );
}
