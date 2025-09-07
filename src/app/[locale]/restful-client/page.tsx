'use client';
import { EndpointUrl } from '@/components/restClient/EndpointUrl';
import { Method } from '@/components/restClient/Method';
import { ResponseSection } from '@/components/restClient/ResponseSection';
import { RequestTabs } from '@/components/restClient/RequestTabs';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function Page() {
  const t = useTranslations('RestFulClient');
  const [method, setMethod] = useState('');

  return (
    <div className="bg-card border-card-line rounded-lg border p-4">
      <h1 className="mb-3 text-center text-2xl">{t('restClient')}</h1>
      <div className="flex w-full flex-row items-center justify-center">
        <Method sendMethodUp={setMethod} />
        <EndpointUrl />
        <button className="mx-1">{t('sendBtn')}</button>
      </div>
      <div>{method}</div>
      <RequestTabs />

      <ResponseSection />
    </div>
  );
}
