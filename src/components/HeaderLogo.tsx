import { Link } from '@/i18n/navigation';
import Image from 'next/image';

const HeaderLogo = () => {
  return (
    <Link
      className="no-hover-text no-link-decoration flex items-center gap-3"
      href={'/'}
    >
      <Image
        src="/dziki-logo.png"
        width={60}
        height={66}
        priority={true}
        alt="dziki rest client"
      />
      <div className="flex flex-col items-center justify-between uppercase">
        <p className="text-5xl font-bold">Dziki</p>
        <strong className="text-xl font-bold">Rest client</strong>
      </div>
    </Link>
  );
};
export default HeaderLogo;
