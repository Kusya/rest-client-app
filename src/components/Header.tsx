'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import LocaleSwitcher from './LocaleSwitcher';
import HeaderLogo from './HeaderLogo';

export default function Header() {
  const t = useTranslations('HomePage');

  return (
    <header className="flex items-center gap-10 px-5 py-2">
      <HeaderLogo />
      <LocaleSwitcher />
      <div>
        <nav className="flex gap-2">
          <Link href="/sign-in" className="rounded border px-3 py-1">
            Sign In
          </Link>
          <Link href="/sign-up" className="rounded border px-3 py-1">
            Sign Up
          </Link>
        </nav>
      </div>
    </header>
  );
}
