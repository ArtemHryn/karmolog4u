import { authOptions } from '@/lib/authOptions.js';
import { getServerSession } from 'next-auth';
import { localizedRedirect as redirect } from '@/i18n/serverNavigation';

const CabinetPage = async () => {
  const session = await getServerSession(authOptions);

  if (!session) {
    await redirect('/cabinet/login');
  }
  const redirectTo =
    session.user.role === 'ADMIN' ? '/cabinet/dashboard/admin/products' : '/cabinet/dashboard/user';

  await redirect(redirectTo);
};

export default CabinetPage;
