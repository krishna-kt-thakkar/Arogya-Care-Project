import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../hooks/useLanguage';
import LanguagePicker from '../components/common/LanguagePicker';
import { Button, Scene } from '../ui';
import './landing.css';

export default function WelcomePage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user } = useAuth();
  const still = useReducedMotion();

  const proceed = () => {
    localStorage.setItem('arogya_hasSeenWelcome', 'true'); // a display preference, not health data
    navigate('/dashboard', { replace: true });
  };

  return (
    <main className="lp welcome">
      <LanguagePicker />
      <Scene kind="heart" />
      <motion.h1 initial={still ? false : { opacity: 0, rotateX: -60 }} animate={{ opacity: 1, rotateX: 0 }} transition={{ duration: 0.6 }} style={{ fontSize: 'clamp(1.8rem,6vw,2.8rem)' }}>
        {t('welcome.title').replace('{name}', user?.name ?? '')}
      </motion.h1>
      <p>{t('welcome.text')}</p>
      <Button onClick={proceed}>{t('welcome.go')}</Button>
    </main>
  );
}
