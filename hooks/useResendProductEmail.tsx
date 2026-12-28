import { base_url } from '@/helper/consts';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';

const resendProductEmail = async (token: string, paymentId: string) => {
  const res = await fetch(`${base_url}/admin/payments/resend-product-email/${paymentId}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  const responseText = await res.text();
  let responseData: { message?: string | string[] } = {};

  if (responseText) {
    try {
      responseData = JSON.parse(responseText);
    } catch {
      responseData = { message: responseText };
    }
  }

  if (!res.ok) {
    const message = Array.isArray(responseData.message)
      ? responseData.message[0]
      : responseData.message || 'Не вдалося повторно надіслати лист';
    throw new Error(message);
  }

  return responseData;
};

const useResendProductEmail = (token: string) =>
  useMutation({
    mutationFn: (paymentId: string) => resendProductEmail(token, paymentId),
    onSuccess: () => toast.success('Лист успішно надіслано повторно'),
    onError: (error: Error) => toast.error(error.message),
  });

export default useResendProductEmail;
