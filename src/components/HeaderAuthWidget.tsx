import { ROUTES } from '@/config/routes';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

function HeaderAuthWidget({
  isLoggedIn,
  handleSignOut,
}: {
  isLoggedIn: boolean;
  handleSignOut: () => void;
}) {
  const t = useTranslations('Header');

  return (
    <div>
      {isLoggedIn ? (
        <button onClick={handleSignOut}>{t('signOutButton')}</button>
      ) : (
        <nav className="flex gap-2">
          <Link
            href={ROUTES.signIn}
            className="no-hover-text no-link-decoration bg-primary border-primary cursor-pointer rounded-md border px-3 py-1 transition-all duration-300 ease-in-out hover:bg-[var(--chart-1)]"
          >
            {t('signInLink')}
          </Link>
          <Link
            href={ROUTES.signUp}
            className="no-link-decoration rounded-md border px-3 py-1"
          >
            {t('signUpLink')}
          </Link>
        </nav>
      )}
    </div>
  );
}

export default HeaderAuthWidget;
