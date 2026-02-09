import { useColorScheme } from 'react-native';

const lightColors = {
  primary: '#6610f2',
  primaryDark: '#6f42c1',
  background: '#F6F7FB',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  text: '#0F172A',
  muted: '#64748B',
  border: '#E2E8F0',
  success: '#22C55E',
  danger: '#EF4444',
  white: '#FFFFFF',
  black: '#000000',
};

const darkColors = {
  primary: '#6f42c1',
  primaryDark: '#6610f2',
  background: '#0F172A',
  surface: '#1E293B',
  card: '#0F172A',
  text: '#F8FAFC',
  muted: '#94A3B8',
  border: '#334155',
  success: '#22C55E',
  danger: '#EF4444',
  white: '#FFFFFF',
  black: '#000000',
};

const getTheme = (scheme) => {
  const isDark = scheme === 'dark';
  return {
    scheme: isDark ? 'dark' : 'light',
    colors: isDark ? darkColors : lightColors,
  };
};

const useTheme = () => {
  const scheme = useColorScheme();
  return getTheme(scheme);
};

export { getTheme, useTheme };
