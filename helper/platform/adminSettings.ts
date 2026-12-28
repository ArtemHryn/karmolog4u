import { base_url } from '@/helper/consts';
import type { AdminSettings, ResendProductEmailPayload } from './adminSettings.types';

export class SettingsApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'SettingsApiError';
    this.status = status;
  }
}

const getErrorMessage = (payload: unknown, fallback: string) => {
  if (payload && typeof payload === 'object' && 'message' in payload) {
    const message = (payload as { message?: unknown }).message;
    if (Array.isArray(message)) return message[0] || fallback;
    if (typeof message === 'string' && message) return message;
  }

  return fallback;
};

const readResponse = async (response: Response) => {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
};

export const updateAdminSettings = async (token: string, settings: AdminSettings) => {
  const response = await fetch(`${base_url}/admin/settings`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(settings),
  });
  const payload = await readResponse(response);

  if (!response.ok) {
    throw new SettingsApiError(getErrorMessage(payload, 'Не вдалося зберегти налаштування'), response.status);
  }

  return settings;
};

export const resendProductEmail = async (token: string, data: ResendProductEmailPayload) => {
  const response = await fetch(`${base_url}/admin/payments/resend-product-email`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  const payload = await readResponse(response);

  if (!response.ok) {
    throw new SettingsApiError(getErrorMessage(payload, 'Не вдалося повторно надіслати лист'), response.status);
  }

  return payload;
};
