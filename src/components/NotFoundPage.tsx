import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

const NotFoundPage = () => {
  const t = useTranslations('PageNotFound');

  return (
    <div className="flex w-full flex-col items-center justify-center gap-10">
      <Image
        width={350}
        height={400}
        priority={true}
        src="/image/not-found.png"
        alt="Not found page image"
      />
      <h2 className="text-4xl font-bold uppercase">{t('title')}</h2>
      <Link
        href="/"
        className="rounded-[10%] border-1 border-[#f5822f] bg-[#f5822f] p-1.5 text-white hover:text-inherit hover:no-underline"
      >
        {t('goToHomeButton')}
      </Link>
    </div>
  );
};

export default NotFoundPage;
