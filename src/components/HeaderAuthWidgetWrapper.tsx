'use client';

import { useEffect, useState } from 'react';
import HeaderAuthWidget from './HeaderAuthWidget';

function HeaderAuthWidgetWrapper() {
  const hasUser = true;
  const [isLoggedIn, setIsLoggedIn] = useState(hasUser);

  useEffect(() => {
    setIsLoggedIn(hasUser);
  }, [hasUser]);

  const handleSignOut = () => {
    //here should add method to global logout
    setIsLoggedIn(false);
  };

  return (
    <HeaderAuthWidget isLoggedIn={isLoggedIn} handleSignOut={handleSignOut} />
  );
}

export default HeaderAuthWidgetWrapper;
