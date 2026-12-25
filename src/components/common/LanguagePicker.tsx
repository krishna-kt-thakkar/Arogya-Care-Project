import { useLanguage } from '../../hooks/useLanguage';
import { AppLanguage, LANGS, LANG_NAMES } from '../../utils/translations';

export default function LanguagePicker() {
  const { language, changeLanguage, t } = useLanguage();
  return (
    <select aria-label={t('common.language')} value={language} onChange={e => changeLanguage(e.target.value as AppLanguage)} className="lang-picker">
      {LANGS.map(c => <option key={c} value={c} lang={c}>{LANG_NAMES[c]}</option>)}
    </select>
  );
}
