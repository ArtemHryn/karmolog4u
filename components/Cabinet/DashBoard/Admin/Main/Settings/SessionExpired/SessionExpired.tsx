'use client';

import { useEffect } from 'react';
import { signOut } from 'next-auth/react';
import { useRouter } from '@/i18n/navigation';

const SessionExpired = () => {
  const router = useRouter();

  useEffect(() => {
    void signOut({ redirect: false }).finally(() => router.replace('/cabinet/login'));
  }, [router]);

  return null;
};

export default SessionExpired;
