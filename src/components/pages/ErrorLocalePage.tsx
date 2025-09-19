'use client';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useEffect } from 'react';

const ErrorLocalePage = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  const t = useTranslations('ErrorPage');
  useEffect(() => {
    console.error(error.message);
  }, [error]);

  return (
    <div className="flex w-full flex-col items-center justify-center gap-5 pt-[92px]">
      <Image
        width={350}
        height={388}
        priority={true}
        src="/image/app-error.webp"
        alt="Error page image"
      />
      <div className="flex flex-col items-center gap-2">
        <p className="text-8xl font-bold">500</p>
        <h2 className="text-4xl font-bold uppercase">{t('title')}</h2>
        <button onClick={() => reset()}>{t('resetButton')}</button>
      </div>
    </div>
  );
};

export default ErrorLocalePage;
