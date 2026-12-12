import { localizedRedirect as redirect } from '@/i18n/serverNavigation';

const UserPage = async () => {
  await redirect('/cabinet/dashboard/user/achievement');
};

export default UserPage;
