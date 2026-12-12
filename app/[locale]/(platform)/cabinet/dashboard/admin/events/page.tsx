import { authOptions } from '@/lib/authOptions';
import Events from '../../../../../../../components/Cabinet/DashBoard/Admin/Main/Events/Events';
import { getServerSession } from 'next-auth';
import { localizedRedirect as redirect } from '@/i18n/serverNavigation';

const EventsPage = async () => {
  // @ts-expect-error: JS authOptions is untyped
  const session = await getServerSession(authOptions);
  const accessToken = session?.accessToken;
  if (!accessToken) {
    await redirect('/login');
  }
  return <Events token={accessToken || ''} />;
};

export default EventsPage;
