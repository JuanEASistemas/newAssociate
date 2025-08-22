// src/shared/components/StatusBarComponent.tsx
import { useEffect } from 'react';

import { StatusBar } from 'react-native';
import { useThemeContext } from '@/shared/contexts';

export const StatusBarComponent = () => {
  const { themeName } = useThemeContext();

  useEffect(() => {
    StatusBar.setTranslucent(true);
    StatusBar.setBarStyle(themeName === 'light' ? 'dark-content' : 'light-content');
    StatusBar.setBackgroundColor('transparent');
  }, [themeName]);

  return null;
};
