'use client';

import { Session } from '@supabase/supabase-js';
import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
} from 'react';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from '@/i18n/navigation';
import { ROUTES } from '@/config/routes';

const AuthContext = createContext<Session | null>(null);

export function AuthProvider({
  children,
  initialSession,
}: {
  children: ReactNode;
  initialSession: Session | null;
}) {
  const [session, setSession] = useState(initialSession);
  const sessionRef = useRef(session);
  const router = useRouter();

  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    const interval = setInterval(async () => {
      try {
        const {
          data: { session: currentSession },
        } = await supabase.auth.getSession();

        if (!currentSession && sessionRef.current) {
          console.log('Token was expired or deleted!');
          await supabase.auth.signOut();
          router.push(ROUTES.home);
          return;
        }
        if (currentSession?.expires_at) {
          const now = Math.floor(Date.now() / 1000);
          if (now >= currentSession.expires_at) {
            console.log('Token was expired!');
            await supabase.auth.signOut();
            router.push(ROUTES.home);
            return;
          }
        }

        if (
          JSON.stringify(currentSession) !== JSON.stringify(sessionRef.current)
        ) {
          setSession(currentSession);
        }
      } catch (error) {
        console.error('Error while checking token:', error);
      }
    }, 3000);

    return () => {
      subscription.unsubscribe();
      clearInterval(interval);
    };
  }, [router]);

  return (
    <AuthContext.Provider value={session}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
