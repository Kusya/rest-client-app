import LocaleSwitcher from './LocaleSwitcher';
import HeaderLogo from './HeaderLogo';
import HeaderAuthWidgetWrapper from './HeaderAuthWidgetWrapper';

function Header({ scrolled }: { scrolled?: boolean }) {
  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 flex items-center justify-between gap-10 px-5 transition-all duration-300 ${scrolled ? 'py-1 shadow-md' : 'p-2'}`}
    >
      <HeaderLogo />
      <div className="flex flex-wrap items-center justify-end gap-1 sm:gap-4">
        <LocaleSwitcher />
        <HeaderAuthWidgetWrapper />
      </div>
    </header>
  );
}

export default Header;
