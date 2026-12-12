import { localizedRedirect as redirect } from '@/i18n/serverNavigation';

const page = async () => {
  await redirect('/cabinet/dashboard/user/education');
};

export default page;
