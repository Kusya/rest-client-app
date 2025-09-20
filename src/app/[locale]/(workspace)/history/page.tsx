import dynamic from 'next/dynamic';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { createClient } from '@/utils/supabase/server';
import { isUserAuth } from '@/utils/isUserAuth';

const HistoryPage = dynamic(() => import('@/components/pages/HistoryPage'), {
  loading: () => <LoadingSkeleton />,
});

export default async function PrivatePage() {
  const client = await createClient();
  await isUserAuth(client);
  return <HistoryPage />;
}
