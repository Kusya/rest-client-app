import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { ROUTES } from '@/config/routes';
import { redirect } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';
import dynamic from 'next/dynamic';

const VariablesPage = dynamic(
  () => import('@/components/variables/VariablesPage'),
  {
    loading: () => <LoadingSkeleton />,
  }
);

export default async function PrivatePage() {
  const locale = await getLocale();
  const isAuth = await new Promise((resolve) => {
    resolve(true);
  }); // Temporary: will be replaced by real authorization check

  if (!isAuth) redirect({ href: ROUTES.signIn, locale: locale });

  return <VariablesPage />;
}
