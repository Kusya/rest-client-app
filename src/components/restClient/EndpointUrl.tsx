'use client';
import { useTranslations } from 'next-intl';

export const EndpointUrl = () => {
  const t = useTranslations('RestFulClient');
  return (
    <div className="p-1">
      <input placeholder={t('restClient')} />
    </div>
  );
};
