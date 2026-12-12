import { localizedRedirect as redirect } from '@/i18n/serverNavigation';

const Dialog = async () => {
  await redirect('/cabinet/login');
};

export default Dialog;
