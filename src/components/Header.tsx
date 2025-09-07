'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import LocaleSwitcher from './LocaleSwitcher';
import HeaderLogo from './HeaderLogo';
import { ROUTES } from '@/config/routes';

function Header({ scrolled }: { scrolled?: boolean }) {
  const t = useTranslations('HomePage');

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 flex items-center justify-between gap-10 px-5 transition-all duration-300 ${scrolled ? 'py-1 shadow-md' : 'p-2'}`}
    >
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

export default Header;
