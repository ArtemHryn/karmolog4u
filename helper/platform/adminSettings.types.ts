export interface AdminSettings {
  insta_subs: number;
  tg_subs: number;
  tik_tok_subs: number;
}

export interface ResendProductEmailPayload {
  clientEmail: string;
  order_id: string;
}

export interface SettingsSectionProps {
  token: string;
}
