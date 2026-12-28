'use client';

import { signOut } from 'next-auth/react';
import { useRouter } from '@/i18n/navigation';
import { toast } from 'react-toastify';
import { SettingsApiError } from '@/helper/platform/adminSettings';

const useHandleSettingsApiError = () => {
  const router = useRouter();

  return (error: Error) => {
    if (error instanceof SettingsApiError && error.status === 401) {
      void signOut({ redirect: false }).finally(() => router.replace('/cabinet/login'));
      return;
    }

    toast.error(error.message);
  };
};

export default useHandleSettingsApiError;
