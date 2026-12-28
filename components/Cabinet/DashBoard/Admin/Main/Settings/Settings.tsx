'use client';

import type { AdminSettings } from '@/helper/platform/adminSettings.types';
import SubscribersSection from './SubscribersSection/SubscribersSection';
import ResendProductEmailSection from './ResendProductEmailSection/ResendProductEmailSection';
import styles from './Settings.module.scss';
import TitleNoStyles from '@/components/Common/TitleNoStyles/TitleNoStyles';

interface SettingsProps {
  initialSettings: AdminSettings;
  token: string;
}

const Settings = ({ initialSettings, token }: SettingsProps) => (
  <main className={styles.page}>
    <TitleNoStyles styled={styles.title}>Налаштування</TitleNoStyles>
    <SubscribersSection token={token} initialSettings={initialSettings} />
    <ResendProductEmailSection token={token} />
  </main>
);

export default Settings;
