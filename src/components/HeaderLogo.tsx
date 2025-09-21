import { Link } from '@/i18n/navigation';
import Image from 'next/image';

import { ROUTES } from '@/config/routes';

const HeaderLogo = () => {
  return (
    <Link
      className="no-hover-text no-link-decoration flex items-center gap-3"
      href={ROUTES.home}
    >
      <Image
        src="/dziki-logo.webp"
        width={60}
        height={66}
        priority={true}
        alt="dziki rest client"
      />
      <div className="flex flex-col items-center justify-between uppercase">
        <p className="text-5xl font-bold">Dziki</p>
        <strong className="font-s font-bold sm:text-xl">Rest client</strong>
      </div>
    </Link>
  );
};
export default HeaderLogo;
