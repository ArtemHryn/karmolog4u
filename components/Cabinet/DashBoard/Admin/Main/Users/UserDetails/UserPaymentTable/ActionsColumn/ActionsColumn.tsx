import { PaymentsRow } from '@/types/admin_user_details';
import OpenMenuIcon from '../../UserCoursesInfo/UserCourseInfoTable/ActionsColumn/Icons/OpenMenuIcon';
import { useSession } from 'next-auth/react';
import { useRef } from 'react';
import { OverlayPanel } from 'primereact/overlaypanel';

import styles from './ActionsColumn.module.scss';
import useDeclinePayment from '@/hooks/useDeclinePayment';
import useResendProductEmail from '@/hooks/useResendProductEmail';
import { open_Sans } from '@/app/[locale]/fonts';
import { toast } from 'react-toastify';

interface ActionsColumnProps {
  id: string;
  rowData: PaymentsRow;
}

const ActionsColumn = ({ rowData, id }: ActionsColumnProps) => {
  const op = useRef<OverlayPanel>(null);
  const { data: session } = useSession();
  const mutate = useDeclinePayment(session?.accessToken || '', id);
  const resendEmail = useResendProductEmail(session?.accessToken || '');

  const copyPaymentId = async () => {
    try {
      await navigator.clipboard.writeText(rowData.orderReference);
      toast.success('ID платежу скопійовано');
    } catch {
      toast.error('Не вдалося скопіювати ID платежу');
    }
  };

  if (rowData.status !== 'PENDING' && rowData.status !== 'APPROVED') return null;

  return (
    <div>
      {' '}
      <button
        type="button"
        onClick={e => {
          op.current?.toggle(e);
        }}
      >
        <OpenMenuIcon />
      </button>
      <OverlayPanel ref={op} className={styles.over_panel}>
        <ul className={styles.list}>
          <li>
            <button
              type="button"
              className={`${styles.button} ${open_Sans.className}`}
              onClick={copyPaymentId}
            >
              Копіювати ID
            </button>
          </li>
          {rowData.status === 'PENDING' && (
            <li>
              <button
                type="button"
                className={`${styles.button} ${open_Sans.className}`}
                onClick={() => mutate.mutate(rowData.id)}
                disabled={mutate.isPending}
              >
                Відхилити
              </button>
            </li>
          )}
          {rowData.status === 'APPROVED' && (
            <li>
              <button
                type="button"
                className={`${styles.button} ${open_Sans.className}`}
                onClick={() => resendEmail.mutate(rowData.id)}
                disabled={resendEmail.isPending}
              >
                {resendEmail.isPending ? 'Відправлення...' : 'Надіслати лист повторно'}
              </button>
            </li>
          )}
        </ul>
      </OverlayPanel>
    </div>
  );
};

export default ActionsColumn;
