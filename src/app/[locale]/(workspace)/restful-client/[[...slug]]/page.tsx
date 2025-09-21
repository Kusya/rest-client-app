import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { createClient } from '@/utils/supabase/server';
import dynamic from 'next/dynamic';
import { isUserAuth } from '@/utils/isUserAuth';
const RestClientWrapper = dynamic(
  () => import('@/components/restClient/RestClientWrapper'),
  {
    loading: () => <LoadingSkeleton />,
  }
);
export default async function Page() {
  const supabase = await createClient();
  isUserAuth(supabase);
  return <RestClientWrapper />;
}
