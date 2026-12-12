import { localizedRedirect as redirect } from '@/i18n/serverNavigation';

const AdminPage = async () => {
  await redirect('/cabinet/dashboard/admin/products');
};

export default AdminPage;
