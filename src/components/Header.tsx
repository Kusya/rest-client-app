'use client';

import { useState } from 'react';
import LocaleSwitcher from './LocaleSwitcher';

import { SharedModal } from '@/components/SharedModal';
import HeaderLogo from './HeaderLogo';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="flex items-center gap-10 px-5 py-2">
      <HeaderLogo />
      <div>
        <button onClick={() => setIsOpen((prev) => !prev)}>Open Modal</button>
      </div>
      <LocaleSwitcher />
      <SharedModal isOpen={isOpen} handleClose={() => setIsOpen(false)}>
        Shared Modal Component
      </SharedModal>
    </header>
  );
}
