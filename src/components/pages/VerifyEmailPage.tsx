import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { mailRoutes } from '@/config/mailRoutes';
import { Gmail } from '@/components/svgs';

const VerifyEmailPage = () => {
  const t = useTranslations('VerifyEmailPage');

  return (
    <div className="flex w-full flex-col items-center justify-center gap-5">
      <Image
        width={350}
        height={400}
        priority={true}
        src="/image/verify-email.webp"
        alt={t('title')}
        className="mr-15"
      />
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-4xl font-bold uppercase">{t('title')}</h2>
        <Link
          className="no-hover-text no-link-decoration bg-primary border-primary inline-flex cursor-pointer items-center justify-between gap-2 rounded-md border px-3 py-1 whitespace-nowrap transition-all duration-300 ease-in-out hover:bg-[var(--chart-1)]"
          aria-label="open gmail inbox"
          href={mailRoutes.gmail}
          target="_blank"
          rel="noopener noreferrer"
          title="Open your inbox"
        >
          {`${t('openInboxTitle')}`}
          <Gmail className="h-7 w-7" />
        </Link>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
