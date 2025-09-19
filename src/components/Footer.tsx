import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { RssLogo, Github } from '@/components/svgs';

const githubLinkAuthors = [
  { title: 'Irene Boyko', href: 'https://github.com/irinaboiko' },
  { title: 'Kusya', href: 'https://github.com/Kusya' },
  { title: 'Mikalai', href: 'https://github.com/nickoff' },
];

export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="flex flex-wrap items-center justify-center gap-10 pt-4 pb-6">
      <Link href={'https://rs.school/courses/reactjs'}>
        <RssLogo className="h-7 w-7 rounded-full border-2 border-white" />
      </Link>
      {t('footerSign')}
      <div className="flex items-center justify-start gap-2">
        <Link href={'https://github.com/Kusya/rest-client-app'}>
          <Github className="h-6 w-6 fill-current" />
        </Link>
        {t('githubDescription')}
        {githubLinkAuthors.map((link, index) => (
          <Link key={link.href} href={link.href}>
            {link.title}
            {index + 1 < githubLinkAuthors.length && ','}
          </Link>
        ))}
      </div>
    </footer>
  );
}
