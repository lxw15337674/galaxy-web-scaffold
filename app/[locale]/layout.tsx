import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import '../globals.css';
import { AppShellHeader } from '@/components/AppShellHeader';
import { HtmlLangSync } from '@/components/HtmlLangSync';
import { ThemeProvider } from '@/components/theme-provider';
import { LOCALES } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { getHtmlLang } from '@/i18n/locale-meta';
import { routing } from '@/i18n/routing';
import { getSiteOrigin } from '@/lib/seo/site-origin';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], display: 'swap' });
const metadataBase = getSiteOrigin();

export const dynamicParams = false;

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

function resolveLocale(locale: string) {
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return locale;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  const locale = resolveLocale(requestedLocale);
  const messages = getMessages(locale);

  return {
    metadataBase,
    title: {
      default: messages.common.siteName,
      template: `%s | ${messages.common.siteName}`,
    },
    description: messages.home.metadataDescription,
    keywords: [...messages.home.metadataKeywords],
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: requestedLocale } = await params;
  const locale = resolveLocale(requestedLocale);

  return (
    <html lang={getHtmlLang(locale)} suppressHydrationWarning>
      <body className={spaceGrotesk.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <HtmlLangSync />
          <AppShellHeader locale={locale} />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
