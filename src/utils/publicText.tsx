// Short keys for the signed-out pages (landing, sign-in, /tools). Same language setting as the rest of the app.
import LanguagePicker from '../components/common/LanguagePicker';
import { useLanguage } from '../hooks/useLanguage';

type PublicKey = 'h1' | 'sub' | 'create' | 'signin' | 'name' | 'email' | 'password' | 'phone' | 'send' | 'code' | 'verify' | 'google' | 'forgot' | 'emergency' | 'medicines' | 'log' | 'tools' | 'note';

export function usePublicText() {
  const { language, t } = useLanguage();
  return {
    t: (k: PublicKey) => t(`public.${k}`),
    dir: language === 'ar' ? 'rtl' as const : 'ltr' as const,
    picker: <LanguagePicker />,
  };
}
