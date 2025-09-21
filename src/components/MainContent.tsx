'use client';

import { ROUTES } from '@/config/routes';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import AboutTeam from './AboutTeam';
import AboutProject from '@/components/AboutProject';
import AboutCourse from '@/components/AboutCourse';
import { NavLinksWrapper } from '@/components/NavLinksWrapper';
import { useAuth } from '@/context/AuthContext';

function MainContent() {
  const t = useTranslations('MainPage');
  const user = useAuth()?.user;

  return (
    <div className="flex w-full flex-col items-center">
      <section className="flex w-full flex-col items-center justify-between bg-[url('/bg-welcome.svg')] bg-cover bg-center bg-no-repeat px-6 py-10 md:flex-row md:px-25">
        <div className="flex max-w-2xl flex-col gap-10 text-center md:text-left">
          <h1 className="accent-word text-4xl leading-tight font-bold sm:text-5xl md:text-6xl">
            {user
              ? t.rich('welcomeUserHeading', {
                  userName: user.user_metadata.name,
                  span: (chunk) => (
                    <span className="color-[var(--accent)]">{chunk}</span>
                  ),
                })
              : t.rich('welcomeHeading', {
                  span: (chunk) => (
                    <span className="color-[var(--accent)]">{chunk}</span>
                  ),
                })}
          </h1>
          <div className="flex flex-col items-center justify-start gap-5 sm:flex-row">
            {user ? (
              <NavLinksWrapper
                wrapperStyles="flex items-center flex-wrap md:justify-start justify-center gap-7"
                linkStyles="flex items-center gap-2 no-link-decoration no-hover-text rounded border border-[var(--primary)] bg-[var(--primary)] px-4 py-2 text-s sm:text-l md:text-2xl font-bold hover:bg-[var(--chart-1)]"
              />
            ) : (
              <>
                <Link
                  href={ROUTES.signIn}
                  className="no-link-decoration no-hover-text rounded border border-[var(--primary)] bg-[var(--primary)] px-4 py-2 text-2xl font-bold hover:bg-[var(--chart-1)]"
                >
                  {t('signInLink')}
                </Link>
                <Link
                  href={ROUTES.signUp}
                  className="no-link-decoration rounded border px-4 py-2 text-2xl font-bold"
                >
                  {t('signUpLink')}
                </Link>
              </>
            )}
          </div>
        </div>
        <Image
          width={426}
          height={640}
          src="/image/main-page.webp"
          alt="Main page welcome image"
        />
      </section>
      <AboutTeam />
      <AboutProject />
      <AboutCourse />
    </div>
  );
}

export default MainContent;
