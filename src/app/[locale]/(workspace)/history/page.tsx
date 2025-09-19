'use server';

import { HistoryTable } from '@/components/HistoryTable';
import { createClient } from '@/utils/supabase/server';
import { getTranslations } from 'next-intl/server';
import { isUserAuth } from '@/utils/isUserAuth';

export default async function Page() {
  const t = await getTranslations('History');
  const supabase = await createClient();
  await isUserAuth(supabase);
  const { data: requests, error } = await supabase
    .from('request_history')
    .select('*');

  return (
    <div className="bg-card border-card-line w-full border p-4">
      <h1 className="mb-3 text-center text-2xl">{t('title')}</h1>
      <HistoryTable initialRequests={requests || []} error={error} />
    </div>
  );
}
