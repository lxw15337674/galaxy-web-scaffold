'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Check, Globe2 } from 'lucide-react';
import { ModeToggle } from '@/components/ModeToggle';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { type Locale, stripLocalePrefix, withLocalePrefix } from '@/i18n/config';
import { getLocaleLabel } from '@/i18n/locale-meta';
import { getMessages } from '@/i18n/messages';
import { cn } from '@/lib/utils';

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const messages = getMessages(locale);
  const barePath = stripLocalePrefix(pathname ?? '/');
  const navItems = [
    { href: withLocalePrefix('/', locale), label: messages.common.navHome, match: '/' },
    { href: withLocalePrefix('/starter', locale), label: messages.common.navStarter, match: '/starter' },
    { href: withLocalePrefix('/data', locale), label: messages.common.navData, match: '/data' },
  ];
  const localeOptions = (['en', 'zh', 'es', 'ja'] as const).map((option) => ({
    locale: option,
    label: getLocaleLabel(option),
    href: withLocalePrefix(barePath === '/' ? '/' : barePath, option),
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-[rgba(255,252,245,0.72)] backdrop-blur-xl dark:border-white/10 dark:bg-[rgba(10,15,26,0.72)]">
      <div className="mx-auto max-w-6xl px-4 py-4 md:px-6">
        <div className="flex items-center gap-3">
          <Link href={withLocalePrefix('/', locale)} className="min-w-0">
            <div className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-700 dark:text-sky-300">
              {messages.common.siteTagline}
            </div>
            <div className="truncate text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
              {messages.common.siteName}
            </div>
          </Link>

          <div className="ml-auto flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Globe2 className="size-4" />
                  <span>{getLocaleLabel(locale)}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {localeOptions.map((option) => (
                  <DropdownMenuItem key={option.locale} asChild>
                    <Link href={option.href} className="flex w-full items-center gap-2">
                      <span>{option.label}</span>
                      {option.locale === locale ? <Check className="ml-auto size-4" /> : null}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <ModeToggle
              toggleLabel={messages.common.themeLabel}
              themeLightLabel={messages.common.themeLight}
              themeDarkLabel={messages.common.themeDark}
              themeSystemLabel={messages.common.themeSystem}
            />
          </div>
        </div>

        <nav className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {navItems.map((item) => {
            const isActive = item.match === '/' ? barePath === '/' : barePath.startsWith(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition',
                  isActive
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                    : 'border border-slate-300 bg-white/70 text-slate-700 hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
