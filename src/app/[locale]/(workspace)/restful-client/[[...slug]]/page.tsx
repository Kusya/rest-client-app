import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { ROUTES } from '@/config/routes';
import { redirect } from '@/i18n/navigation';
import { createClient } from '@/utils/supabase/server';
import { getLocale } from 'next-intl/server';
import dynamic from 'next/dynamic';
const RestClientWrapper = dynamic(
  () => import('@/components/restClient/RestClientWrapper'),
  {
    loading: () => <LoadingSkeleton />,
  }
);
export default async function Page() {
  const locale = await getLocale();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect({ href: ROUTES.signIn, locale: locale });
  return <RestClientWrapper />;
}
