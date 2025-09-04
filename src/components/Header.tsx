import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Header() {
  const t = useTranslations('HomePage');

  return (
    <header>
      <h2>{t('headerTitle')}</h2>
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
