'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import { useParams } from 'next/navigation';
import { ChangeEvent, ReactNode, startTransition } from 'react';

interface LocaleSwitcherSelectProps {
  children: ReactNode;
  defaultValue: string;
}

export default function LocaleSwitcherSelect(props: LocaleSwitcherSelectProps) {
  const { defaultValue, children } = props;
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  console.log(params);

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
      >
        {children}
      </select>
    </label>
  );
}
