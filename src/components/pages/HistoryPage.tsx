import { getTranslations } from 'next-intl/server';
import { createClient } from '@/utils/supabase/server';
import { isUserAuth } from '@/utils/isUserAuth';
import { HistoryTable } from '@/components/HistoryTable';

export default async function HistoryPage() {
  const t = await getTranslations('History');
  const supabase = await createClient();
  await isUserAuth(supabase);
  const { data: requests, error } = await supabase
    .from('request_history')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="bg-card border-card-line w-full border p-4">
      <h1 className="mb-3 text-center text-2xl">{t('title')}</h1>
      <HistoryTable initialRequests={requests || []} error={error} />
    </div>
  );
}
