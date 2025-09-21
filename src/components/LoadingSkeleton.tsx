import { useTranslations } from 'next-intl';
import { memo } from 'react';

export const LoadingSkeleton = memo(function Loading() {
  const basicStyle = 'w-2 bg-primary rounded-2xl wave h-6';
  const t = useTranslations('Loading');

  return (
    <div className="flex w-full flex-col items-center justify-center gap-2 p-10">
      <div className="flex gap-2">
        <div className={basicStyle} style={{ animationDelay: '0ms' }}></div>
        <div className={basicStyle} style={{ animationDelay: '100ms' }}></div>
        <div className={basicStyle} style={{ animationDelay: '200ms' }}></div>
        <div className={basicStyle} style={{ animationDelay: '300ms' }}></div>
        <div className={basicStyle} style={{ animationDelay: '400ms' }}></div>
        <div className={basicStyle} style={{ animationDelay: '500ms' }}></div>
      </div>
      <p className="text-2xl font-bold uppercase">{t('title')}</p>
    </div>
  );
});
