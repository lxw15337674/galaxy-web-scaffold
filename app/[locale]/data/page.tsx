import type { Metadata } from 'next';
import Link from 'next/link';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { type Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { routing } from '@/i18n/routing';
import { buildLocaleAlternates } from '@/lib/seo/locale-alternates';
import { toAbsoluteUrl } from '@/lib/seo/site-origin';

interface DataPageProps {
  params: Promise<{ locale: string }>;
}

function resolveLocale(locale: string): Locale {
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return locale;
}

export async function generateMetadata({ params }: DataPageProps): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  const locale = resolveLocale(requestedLocale);
  const messages = getMessages(locale).data;
  const absoluteCanonical = toAbsoluteUrl(`/${locale}/data`);

  return {
    title: messages.metadataTitle,
    description: messages.metadataDescription,
    alternates: {
      canonical: absoluteCanonical,
      languages: buildLocaleAlternates('/data'),
    },
  };
}

export default async function DataPage({ params }: DataPageProps) {
  const { locale: requestedLocale } = await params;
  const locale = resolveLocale(requestedLocale);
  const messages = getMessages(locale).data;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 md:py-12">
      <section className="rounded-[2rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/75 md:p-10">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">{messages.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">{messages.description}</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/70">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{messages.apiTitle}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{messages.apiDescription}</p>
          <div className="mt-6 space-y-3">
            <Link
              href="/api/db-health"
              className="block rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-4 text-sm text-slate-700 transition hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-700"
            >
              <div className="font-medium">{messages.endpointHealthLabel}</div>
              <div className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">GET /api/db-health</div>
            </Link>
            <Link
              href="/api/example-items"
              className="block rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-4 text-sm text-slate-700 transition hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-700"
            >
              <div className="font-medium">{messages.endpointExampleLabel}</div>
              <div className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">GET /api/example-items</div>
            </Link>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/70">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{messages.dbTitle}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{messages.dbDescription}</p>
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="font-mono text-xs text-slate-500 dark:text-slate-400">db/schema.ts</div>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{messages.schemaHint}</p>
          </div>
        </div>
      </section>

      <section className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/70">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{messages.envTitle}</h2>
        <ul className="mt-6 space-y-3">
          {messages.envItems.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
