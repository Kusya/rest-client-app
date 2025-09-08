'use client';
import { Method } from '@/components/restClient/Method';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function Page() {
  const t = useTranslations('RestFulClient');
  const [method, setMethod] = useState('');

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <h1 className="mb-3 text-center text-2xl">{t('restClient')}</h1>
      <div className="flex">
        <Method sendMethodUp={setMethod} />
      </div>
      <div>{method}</div>
    </div>
  );
}
