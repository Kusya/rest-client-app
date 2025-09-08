'use client';
import { EndpointUrl } from '@/components/restClient/EndpointUrl';
import { Method } from '@/components/restClient/Method';
import { RequestTabs } from '@/components/restClient/RequestTabs';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function Page() {
  const t = useTranslations('RestFulClient');
  const [method, setMethod] = useState('');

  return (
    <div>
      <div className="flex w-full flex-row items-center">
        <Method sendMethodUp={setMethod} />
        <EndpointUrl />
        <button className="mx-1">{t('sendBtn')}</button>
      </div>
      {/* //todo: next line is a stub. remove if not needed */}
      <div>{method}</div>
      <RequestTabs />
    </div>
  );
}
