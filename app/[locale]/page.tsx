import type { Metadata } from 'next';
import Link from 'next/link';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '@/i18n/config';
import { getLocaleLabel } from '@/i18n/locale-meta';
import { getMessages } from '@/i18n/messages';
import { routing } from '@/i18n/routing';
import { buildLocaleAlternates } from '@/lib/seo/locale-alternates';
import { toAbsoluteUrl } from '@/lib/seo/site-origin';

interface LocaleIndexPageProps {
  params: Promise<{ locale: string }>;
}

function resolveLocale(locale: string): Locale {
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return locale;
}

export async function generateMetadata({ params }: LocaleIndexPageProps): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  const locale = resolveLocale(requestedLocale);
  const messages = getMessages(locale).home;
  const absoluteCanonical = toAbsoluteUrl(`/${locale}`);

  return {
    title: {
      absolute: messages.metadataTitle,
    },
    description: messages.metadataDescription,
    alternates: {
      canonical: absoluteCanonical,
      languages: buildLocaleAlternates('/'),
    },
    openGraph: {
      type: 'website',
      url: absoluteCanonical,
      title: messages.metadataTitle,
      description: messages.metadataDescription,
      siteName: messages.metadataTitle,
    },
    twitter: {
      card: 'summary_large_image',
      title: messages.metadataTitle,
      description: messages.metadataDescription,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleIndexPage({ params }: LocaleIndexPageProps) {
  const { locale: requestedLocale } = await params;
  const locale = resolveLocale(requestedLocale);
  const messages = getMessages(locale);
  const destinationCards = [
    {
      href: `/${locale}/starter`,
      title: messages.common.navStarter,
      description: messages.starter.description,
    },
    {
      href: `/${locale}/data`,
      title: messages.common.navData,
      description: messages.data.description,
    },
  ];
  const featureColumns = [
    {
      title: messages.home.foundationTitle,
      description: messages.home.foundationDescription,
      items: messages.home.foundationItems,
    },
    {
      title: messages.home.fullstackTitle,
      description: messages.home.fullstackDescription,
      items: messages.home.fullstackItems,
    },
  ];

  return (
    <main className="pb-16">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 md:px-6 md:py-12">
        <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur dark:border-white/10 dark:bg-slate-950/75 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-700 dark:text-sky-300">
            {messages.home.eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-6xl">
            {messages.home.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300 md:text-lg">
            {messages.home.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/starter`}
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              {messages.home.primaryCta}
            </Link>
            <Link
              href={`/${locale}/data`}
              className="rounded-full border border-slate-300 bg-white/70 px-5 py-3 text-sm font-medium text-slate-800 transition hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-slate-500"
            >
              {messages.home.secondaryCta}
            </Link>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {destinationCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-slate-700"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                {messages.common.siteName}
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                {card.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{card.description}</p>
              <span className="mt-6 inline-flex text-sm font-medium text-sky-700 dark:text-sky-300">
                {card.title}
              </span>
            </Link>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {featureColumns.map((column) => (
            <div
              key={column.title}
              className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                {column.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{column.description}</p>
              <ul className="mt-6 space-y-3">
                {column.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/70">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
            {messages.home.localesTitle}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {messages.home.localesDescription}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {LOCALES.map((option) => (
              <Link
                key={option}
                href={`/${option}`}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
                aria-label={`${messages.home.openLocale}: ${getLocaleLabel(option)}`}
              >
                {getLocaleLabel(option)}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
