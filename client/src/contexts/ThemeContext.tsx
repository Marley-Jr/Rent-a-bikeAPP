import React, { createContext, useContext, useState } from 'react';
import { StatusBarStyle } from 'react-native';

export const colors = {
  dark: {
    background: '#0d0d1f',
    card: '#111128',
    border: '#2a2a4a',
    primary: '#6c63ff',
    text: '#ffffff',
    textSecondary: '#888888',
    textMuted: '#555555',
    success: '#3dd68c',
    successBg: '#0f3d2a',
    danger: '#f87171',
    dangerBg: '#3d0f0f',
    warning: '#f59e42',
    warningBg: '#3d2a0f',
    statusBar: 'light-content' as StatusBarStyle,
  },
  light: {
    background: '#f0f0f5',
    card: '#ffffff',
    border: '#e0e0e0',
    primary: '#6c63ff',
    text: '#1a1a2e',
    textSecondary: '#555555',
    textMuted: '#999999',
    success: '#1a7a4a',
    successBg: '#d4f5e2',
    danger: '#d93636',
    dangerBg: '#fde8e8',
    warning: '#b87010',
    warningBg: '#fef3cd',
    statusBar: 'dark-content' as StatusBarStyle,
  },
};

type Theme = typeof colors.dark;
type ThemeContextType = {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isDark, setIsDark] = useState(true);
  const theme = isDark ? colors.dark : colors.light;
  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};