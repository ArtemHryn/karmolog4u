import { localizedRedirect as redirect } from '@/i18n/serverNavigation';

const OfflineMeetings = async () => {
  await redirect("offline-meetings/nailing");
};

export default OfflineMeetings;
