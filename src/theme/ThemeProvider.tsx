import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { sqlite } from '@/database/client';

export const lightColors = {
  background: '#F5F6FC',
  surface: '#FFFFFF',
  text: '#20243B',
  muted: '#858AA3',
  accent: '#777FD6',
  border: '#E8EAF4',
} as const;
export const darkColors = {
  background: '#171927',
  surface: '#22253A',
  text: '#F5F5FF',
  muted: '#A7ABC3',
  accent: '#A5ACFF',
  border: '#343851',
} as const;
type Colors = typeof lightColors;
type Value = { colors: Colors; isDark: boolean; toggleTheme: () => void; setDarkTheme: (value: boolean) => void };
const Context = createContext<Value | null>(null);

export function ThemeProvider({ children }: React.PropsWithChildren) {
  const [isDark, setDark] = useState(false);
  useEffect(() => {
    try {
      sqlite.execSync('CREATE TABLE IF NOT EXISTS app_settings (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);');
      const saved = sqlite.getFirstSync<{ value: string }>('SELECT value FROM app_settings WHERE key = ?', 'theme');
      if (saved?.value === 'dark') setDark(true);
      if (saved?.value === 'light') setDark(false);
    } catch {
      // Keep the default light theme if local settings are unavailable.
    }
  }, []);

  const setDarkTheme = useCallback((value: boolean) => {
    setDark(value);
    try {
      sqlite.runSync('INSERT OR REPLACE INTO app_settings (key, value) VALUES (?, ?)', 'theme', value ? 'dark' : 'light');
    } catch {
      // The theme still changes for the current session if persistence fails.
    }
  }, []);

  const toggleTheme = useCallback(() => setDarkTheme(!isDark), [isDark, setDarkTheme]);
  const value = useMemo<Value>(() => ({
    colors: (isDark ? darkColors : lightColors) as Colors,
    isDark,
    toggleTheme,
    setDarkTheme,
  }), [isDark, toggleTheme, setDarkTheme]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useAppTheme() {
  const value = useContext(Context);
  if (!value) throw new Error('useAppTheme must be used inside ThemeProvider');
  return value;
}
