import React, { useEffect, useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { useAuth } from '../../contexts/AuthContext';
import LanguagePicker from '../common/LanguagePicker';

const links = [
  ['/dashboard', 'nav.dashboard'], ['/medications', 'nav.medications'], ['/emergency-contacts', 'nav.contacts'], ['/nearby', 'nav.nearby'],
  ['/reports', 'nav.reports'], ['/water-tracker', 'nav.water'], ['/bmi', 'nav.bmi'], ['/workout', 'nav.workout'],
  ['/menstruation', 'nav.cycle'], ['/mental-health', 'nav.mind'], ['/habit-tracker', 'nav.habits'], ['/ai-assistant', 'nav.assistant'],
  ['/ai-mood-companion', 'nav.mood'], ['/doctor-booking', 'nav.booking'], ['/achievements', 'nav.achievements'], ['/devices', 'nav.devices'], ['/blood', 'nav.blood'], ['/privacy', 'nav.privacy'],
] as const;

const Header: React.FC = () => {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className="app-header">
      <div className="bar">
        <Link to="/dashboard" className="brand"><img src="/logo.svg" alt="" className="logo3d" /><span>AarogyaCare</span></Link>
        <div className="tools">
          <a href="tel:112" className="sos">112</a>
          <LanguagePicker />
          {user && <button type="button" className="icon" aria-expanded={open} aria-controls="app-menu" aria-label={t('nav.menu')} onClick={() => setOpen(o => !o)}>{open ? <X size={22} /> : <Menu size={22} />}</button>}
        </div>
      </div>
      {user && open && (
        <nav id="app-menu" aria-label={t('nav.main')} className="menu">
          <p>{user.name}</p>
          <ul>{links.map(([to, key]) => <li key={to}><NavLink to={to}>{t(key)}</NavLink></li>)}</ul>
          <button type="button" className="out" onClick={() => void logout()}><LogOut size={18} />{t('nav.logout')}</button>
        </nav>
      )}
    </header>
  );
};

export default Header;
