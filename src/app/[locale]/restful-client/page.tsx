import { ResponseSection } from '@/components/restClient/ResponseSection';
import { useTranslations } from 'next-intl';
import RequestSection from '@/components/restClient/RequestSection';

export default function Page() {
  const t = useTranslations('RestFulClient');
  return (
    <div className="bg-card border-card-line rounded-lg border p-4">
      <h1 className="mb-3 text-center text-2xl">{t('restClient')}</h1>
      <RequestSection />
      <ResponseSection />
    </div>
  );
}
