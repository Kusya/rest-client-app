import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import dynamic from 'next/dynamic';
import { createClient } from '@/utils/supabase/server';
import { isUserAuth } from '@/utils/isUserAuth';

const VariablesPage = dynamic(
  () => import('@/components/variables/VariablesPage'),
  {
    loading: () => <LoadingSkeleton />,
  }
);

export default async function PrivatePage() {
  const supabase = await createClient();
  await isUserAuth(supabase);

  return <VariablesPage />;
}
