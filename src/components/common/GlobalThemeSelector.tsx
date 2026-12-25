import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../hooks/useLanguage';

export default function GlobalThemeSelector() {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();
  return <button type="button" onClick={toggleTheme} aria-label={t('common.theme')} className="theme-toggle">{isDark ? <Sun size={18} /> : <Moon size={18} />}</button>;
}
