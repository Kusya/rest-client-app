import { useTranslations } from 'next-intl';
import { RestClientWrapper } from '@/components/restClient/RestClientWrapper';

export default function Page() {
  const t = useTranslations('RestFulClient');

  return (
    <div className="bg-card border-card-line h-full w-full border p-4">
      <h1 className="mb-3 text-center text-2xl">{t('restClient')}</h1>
      <RestClientWrapper />
    </div>
  );
}
