'use client';

import { useEffect, useState } from 'react';
import Header from './Header';

function HeaderWrapper() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const hasScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', hasScroll);
    return () => window.removeEventListener('scroll', hasScroll);
  }, []);

  return <Header scrolled={scrolled} />;
}

export default HeaderWrapper;
