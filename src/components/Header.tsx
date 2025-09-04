'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { SharedModal } from '@/components/SharedModal';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations('HomePage');

  return (
    <header>
      <h2>{t('headerTitle')}</h2>
      <div>
        <button onClick={() => setIsOpen((prev) => !prev)}>Open Modal</button>
      </div>

      <SharedModal isOpen={isOpen} handleClose={() => setIsOpen(false)}>
        Shared Modal Component
      </SharedModal>
    </header>
  );
}
