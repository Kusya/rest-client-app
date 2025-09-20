import { ROUTES } from '@/config/routes';
import { Link, useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/context/AuthContext';
import { createClient } from '@/utils/supabase/client';

function HeaderAuthWidget() {
  const t = useTranslations('Header');
  const session = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push(ROUTES.home);
  };
  return (
    <div>
      {session ? (
        <div className="items-center flex flex-wrap justify-end gap-1 sm:gap-4">
          <span className="text-sm">{session.user?.email}</span>
          <button
            onClick={handleSignOut}
            className="no-hover-text no-link-decoration bg-primary border-primary flex cursor-pointer items-center gap-1 rounded-md border px-3 py-1 transition-all duration-300 ease-in-out hover:bg-[var(--chart-1)] sm:gap-2"
          >
            {t('signOutButton')}
          </button>
        </div>
      ) : (
        <nav className="xs:flex-nowrap xs:justify-between flex flex-wrap justify-end gap-1 sm:gap-2">
          <Link
            href={ROUTES.signIn}
            className="no-hover-text no-link-decoration bg-primary border-primary flex cursor-pointer items-center gap-1 rounded-md border px-3 py-1 transition-all duration-300 ease-in-out hover:bg-[var(--chart-1)] sm:gap-2"
          >
            {t('signInLink')}
          </Link>
          <Link
            href={ROUTES.signUp}
            className="no-link-decoration flex items-center gap-1 rounded-md border px-3 py-1 sm:gap-2"
          >
            {t('signUpLink')}
          </Link>
        </nav>
      )}
    </div>
  );
}

export default HeaderAuthWidget;
