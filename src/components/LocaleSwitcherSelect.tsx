'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import { ChangeEvent, ReactNode, startTransition } from 'react';

interface LocaleSwitcherSelectProps {
  children: ReactNode;
  defaultValue: string;
}

const LocaleSwitcherSelect = ({
  defaultValue,
  children,
}: LocaleSwitcherSelectProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleChangeLocale = (e: ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.currentTarget.value;
    startTransition(() => {
      router.replace({ pathname }, { locale: nextLocale });
    });
  };

  return (
    <label htmlFor="locale">
      <select
        defaultValue={defaultValue}
        onChange={handleChangeLocale}
        name="locale"
        id="locale"
        aria-label="change locale"
      >
        {children}
      </select>
    </label>
  );
};

export default LocaleSwitcherSelect;
