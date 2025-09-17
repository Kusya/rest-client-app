import { useTranslations } from 'next-intl';
import { ROUTES } from '@/config/routes';
import { History, Restful, Var } from '@/components/svgs';
import { Link } from '@/i18n/navigation';

export function NavLinksWrapper({
  wrapperStyles,
  linkStyles,
}: {
  wrapperStyles: string;
  linkStyles: string;
}) {
  const t = useTranslations('MainPage');
  const navLink = [
    { href: ROUTES.restfulClient, icon: <Restful />, title: t('navRestful') },
    { href: ROUTES.variables, icon: <Var />, title: t('navVariables') },
    { href: ROUTES.history, icon: <History />, title: t('navHistory') },
  ];
  return (
    <nav>
      <ul className={wrapperStyles}>
        {navLink.map((nav) => (
          <li key={nav.title}>
            <Link className={linkStyles} href={nav.href}>
              <span className="h-5 w-5">{nav.icon}</span>
              {nav.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
