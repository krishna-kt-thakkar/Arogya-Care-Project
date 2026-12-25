import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="app-footer">
      <p>{t('public.note')}</p>
      <p>{t('public.emergency')}: <a href="tel:112">112</a> · <a href="tel:108">108</a></p>
      <p>© {new Date().getFullYear()} AarogyaCare · {t('footer.by')}</p>
    </footer>
  );
};

export default Footer;
