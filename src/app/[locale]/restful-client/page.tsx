'use client';
import { EndpointUrl } from '@/components/restClient/EndpointUrl';
import { Method } from '@/components/restClient/Method';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function Page() {
  const t = useTranslations('RestFulClient');
  const [method, setMethod] = useState('');

  return (
    <div className="">
      <h1 className="mb-3 text-center text-2xl">{t('restClient')}</h1>
      <div className="flex w-full flex-row items-center justify-center">
        <Method sendMethodUp={setMethod} />
        <EndpointUrl />
      </div>
      <div>{method}</div>
    </div>
  );
}
