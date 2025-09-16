'use client';

import { useEffect, useState } from 'react';
import Header from './Header';
import { useRouter } from '@/i18n/navigation';
import { Session } from '@supabase/supabase-js';

import { createClient } from '@/utils/supabase/client';

function HeaderWrapper({ initialSession }: { initialSession: Session | null }) {
  const [scrolled, setScrolled] = useState(false);
  const [session, setSession] = useState(initialSession);
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const hasScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', hasScroll);
    return () => window.removeEventListener('scroll', hasScroll);
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setSession(null);
    router.push('/');
  };

  return (
    <Header scrolled={scrolled} session={session} onSignOut={handleSignOut} />
  );
}

export default HeaderWrapper;
