
export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar_url?: string;
  is_premium: boolean;
  language_preference?: string;
  theme_preference?: string;
  is_active: boolean;
}
