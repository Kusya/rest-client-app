'use client';

import { Session } from '@supabase/supabase-js';
import HeaderAuthWidget from './HeaderAuthWidget';

function HeaderAuthWidgetWrapper({
  session,
  onSignOut,
}: {
  session: Session | null;
  onSignOut: VoidFunction;
}) {
  return <HeaderAuthWidget session={session} onSignOut={onSignOut} />;
}

export default HeaderAuthWidgetWrapper;
