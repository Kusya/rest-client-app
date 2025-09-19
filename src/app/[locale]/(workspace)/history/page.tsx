'use client';

import { useTranslations } from 'next-intl';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/config/routes';
import { useRouter } from '@/i18n/navigation';
import { HistoryTable } from '@/components/HistoryTable';

export default function Page() {
  const t = useTranslations('History');
  const router = useRouter();

  const user = useAuth();
  if (!user) {
    router.push(ROUTES.home);
  }
  return (
    <div className="bg-card border-card-line w-full border p-4">
      <h1 className="mb-3 text-center text-2xl">{t('title')}</h1>
      <HistoryTable />
    </div>
  );
}
