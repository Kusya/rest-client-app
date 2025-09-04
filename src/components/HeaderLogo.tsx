import { Link } from '@/i18n/navigation';
import Image from 'next/image';

const HeaderLogo = () => {
  return (
    <Link className="flex items-center gap-3" href={'/'}>
      <Image
        src="/dziki-logo.png"
        width={60}
        height={66}
        alt="dziki rest client"
      />
      <div className="flex flex-col items-center justify-between uppercase">
        <p className="text-5xl font-bold">Dziki</p>
        <h1 className="text-xl font-bold">Rest client</h1>
      </div>
    </Link>
  );
};
export default HeaderLogo;
