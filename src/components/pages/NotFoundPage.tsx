import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { ROUTES } from '@/config/routes';

const NotFoundPage = () => {
  const t = useTranslations('PageNotFound');

  return (
    <div className="flex w-full flex-col items-center justify-center gap-5 pt-[92px]">
      <Image
        width={350}
        height={400}
        priority={true}
        src="/image/not-found.webp"
        alt="Not found page image"
        className="mr-15"
      />
      <div className="flex flex-col items-center gap-2">
        <p className="text-8xl font-bold">404</p>
        <h2 className="text-4xl font-bold uppercase">{t('title')}</h2>
        <Link
          aria-label="to home page"
          href={ROUTES.home}
        >{`${t('goToHomeButton')}`}</Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
