import { Restful, Var, History } from '@/components/svgs';
import { ROUTES } from '@/config/routes';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { PropsWithChildren } from 'react';

export default function WorkspaceLayout({ children }: PropsWithChildren) {
  const t = useTranslations('MainPage');
  const navLink = [
    { href: ROUTES.restfulClient, icon: <Restful />, title: t('navRestful') },
    { href: ROUTES.variables, icon: <Var />, title: t('navVariables') },
    { href: ROUTES.history, icon: <History />, title: t('navHistory') },
  ];

  return (
    <div className="flex h-[80vh] w-full">
      <aside className="bg-menu h-full w-2xs p-5">
        <nav>
          <ul className="flex flex-col gap-5">
            {navLink.map((nav) => (
              <li key={nav.title}>
                <Link
                  className="no-link-decoration nav-link flex items-center gap-2"
                  href={nav.href}
                >
                  {nav.icon} {nav.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <div className="flex w-full overflow-y-auto">{children}</div>
    </div>
  );
}
