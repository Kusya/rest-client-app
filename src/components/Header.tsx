'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import LocaleSwitcher from './LocaleSwitcher';
import HeaderLogo from './HeaderLogo';
import { ROUTES } from '@/config/routes';

export default function Header() {
  const t = useTranslations('MainPage');

  return (
    <header className="flex items-center justify-between gap-10 px-5 py-2">
      <HeaderLogo />

      <div className="flex items-center gap-4">
        <LocaleSwitcher />
        <div>
          <nav className="flex gap-2">
            <Link href={ROUTES.signIn} className="rounded border px-3 py-1">
              {t('signInLink')}
            </Link>
            <Link href={ROUTES.signUp} className="rounded border px-3 py-1">
              {t('signUpLink')}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
