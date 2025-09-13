import LocaleSwitcher from './LocaleSwitcher';
import HeaderLogo from './HeaderLogo';
import HeaderAuthWidgetWrapper from './HeaderAuthWidgetWrapper';
import { type Session } from '@supabase/supabase-js';

function Header({
  scrolled,
  session,
  onSignOut,
}: {
  scrolled?: boolean;
  session: Session | null;
  onSignOut: VoidFunction;
}) {
  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 flex items-center justify-between gap-10 px-5 transition-all duration-300 ${scrolled ? 'py-1 shadow-md' : 'p-2'}`}
    >
      <HeaderLogo />
      <div className="flex items-center gap-4">
        <LocaleSwitcher />
        <HeaderAuthWidgetWrapper session={session} onSignOut={onSignOut} />
      </div>
    </header>
  );
}

export default Header;
