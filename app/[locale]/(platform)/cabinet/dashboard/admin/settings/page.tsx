import { getServerSession } from 'next-auth';
import type { NextAuthOptions } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { localizedRedirect as redirect } from '@/i18n/serverNavigation';
import { base_url } from '@/helper/consts';
import Settings from '@/components/Cabinet/DashBoard/Admin/Main/Settings/Settings';
import SessionExpired from '@/components/Cabinet/DashBoard/Admin/Main/Settings/SessionExpired/SessionExpired';
import type { AdminSettings } from '@/helper/platform/adminSettings.types';

const getSettings = async (token: string): Promise<AdminSettings | null> => {
  const response = await fetch(`${base_url}/admin/settings`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Не вдалося завантажити налаштування адміністратора');
  }

  const result = await response.json();
  return result.data ?? result;
};

const SettingsPage = async () => {
  const session = await getServerSession(authOptions as unknown as NextAuthOptions);
  const accessToken = session?.accessToken;

  if (!accessToken || session?.user?.role !== 'ADMIN') {
    await redirect('/login');
    return null;
  }

  const settings = await getSettings(accessToken);

  if (!settings) {
    return <SessionExpired />;
  }

  return <Settings initialSettings={settings} token={accessToken} />;
};

export default SettingsPage;
