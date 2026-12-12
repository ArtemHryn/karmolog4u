import { localizedRedirect as redirect } from '@/i18n/serverNavigation';

const EditPage = async () => {
  await redirect('/cabinet/dashboard/admin/events');
};

export default EditPage;
