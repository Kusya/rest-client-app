import { ROUTES } from '@/config/routes';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { Session } from '@supabase/supabase-js';

function HeaderAuthWidget({
  session,
  onSignOut,
}: {
  session: Session | null;
  onSignOut: VoidFunction;
}) {
  const t = useTranslations('Header');

  return (
    <div>
      {session ? (
        <div className="flex items-center gap-4">
          <span className="text-sm">{session.user?.email}</span>
          <button
            onClick={onSignOut}
            className="no-hover-text no-link-decoration bg-primary border-primary cursor-pointer rounded-md border px-3 py-1 transition-all duration-300 ease-in-out hover:bg-[var(--chart-1)]"
          >
            {t('signOutButton')}
          </button>
        </div>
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
