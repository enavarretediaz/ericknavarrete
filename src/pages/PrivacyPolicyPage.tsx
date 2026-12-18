import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { LegalPageCopy } from '../data/internalPagesData';

interface PrivacyPolicyPageProps {
  data: LegalPageCopy;
}

export function PrivacyPolicyPage({ data }: PrivacyPolicyPageProps) {
  return (
    <article className="pt-28 pb-24 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="depth-subsurface inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5"
            style={{ color: 'var(--text-primary)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{data.backHome}</span>
          </Link>

          <span className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
            {data.updatedLabel}
          </span>
        </div>

        <header
          data-scroll-focus="full"
          className="mb-12 pb-10"
          style={{ borderBottom: '1px solid var(--border-hairline)' }}
        >
          <p
            className="font-mono-tech text-xs font-medium tracking-[0.14em] mb-3"
            style={{ color: 'var(--accent-secondary)' }}
          >
            {data.eyebrow}
          </p>
          <h1
            className="display-headline text-3xl sm:text-5xl font-extrabold mb-5"
            style={{ color: 'var(--text-primary)' }}
          >
            {data.h1}
          </h1>
          <p
            className="text-sm sm:text-base leading-relaxed max-w-[68ch]"
            style={{ color: 'var(--text-secondary)' }}
          >
            {data.intro}
          </p>
        </header>

        <div className="space-y-10">
          {data.sections.map((section) => (
            <section
              key={section.title}
              data-scroll-focus="full"
              className="pb-8"
              style={{ borderBottom: '1px solid var(--border-hairline)' }}
            >
              <h2
                className="section-heading text-xl sm:text-2xl font-bold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm sm:text-base leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div data-scroll-focus="full" className="mt-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{data.backHome}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
