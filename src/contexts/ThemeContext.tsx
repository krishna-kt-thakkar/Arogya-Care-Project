import React, { createContext, useContext, useEffect, useState } from 'react';
export type Theme = 'light'|'dark';
const Ctx = createContext<{ theme: Theme; isDark: boolean; setTheme(t: Theme): void; toggleTheme(): void }|undefined>(undefined);
export const useTheme = () => { const c = useContext(Ctx); if (!c) throw new Error('ThemeProvider missing'); return c; };
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => { const s = localStorage.getItem('arogya_theme'); return s === 'light' || s === 'dark' ? s : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; });
  useEffect(() => { const c = document.documentElement.classList; c.remove('theme-light','theme-dark'); c.add(`theme-${theme}`); c.toggle('dark', theme === 'dark'); localStorage.setItem('arogya_theme', theme); }, [theme]);
  return <Ctx.Provider value={{ theme, isDark: theme === 'dark', setTheme, toggleTheme: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }}>{children}</Ctx.Provider>;
};
