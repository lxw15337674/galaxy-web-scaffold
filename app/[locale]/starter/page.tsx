import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { type Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { routing } from '@/i18n/routing';
import { buildLocaleAlternates } from '@/lib/seo/locale-alternates';
import { toAbsoluteUrl } from '@/lib/seo/site-origin';

interface StarterPageProps {
  params: Promise<{ locale: string }>;
}

function resolveLocale(locale: string): Locale {
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return locale;
}

export async function generateMetadata({ params }: StarterPageProps): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  const locale = resolveLocale(requestedLocale);
  const messages = getMessages(locale).starter;
  const absoluteCanonical = toAbsoluteUrl(`/${locale}/starter`);

  return {
    title: messages.metadataTitle,
    description: messages.metadataDescription,
    alternates: {
      canonical: absoluteCanonical,
      languages: buildLocaleAlternates('/starter'),
    },
  };
}

export default async function StarterPage({ params }: StarterPageProps) {
  const { locale: requestedLocale } = await params;
  const locale = resolveLocale(requestedLocale);
  const messages = getMessages(locale).starter;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 md:py-12">
      <section className="rounded-[2rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/75 md:p-10">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">{messages.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">{messages.description}</p>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{messages.blocksTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {messages.blocks.map((block, index) => (
            <div
              key={block}
              className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/70"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700 dark:text-sky-300">
                0{index + 1}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-700 dark:text-slate-200">{block}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/70">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{messages.checklistTitle}</h2>
        <ul className="mt-6 space-y-3">
          {messages.checklist.map((item) => (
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
