import { createContext, useCallback, useContext, useMemo, useEffect, useState } from 'react';

import { GluestackUIProvider } from '@/shared/components';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { DarkTheme, LightTheme } from '@/shared/themes';
import { IThemeProps, IThemeName, IThemeContextData } from '@/shared/types';

const ThemeContext = createContext({} as IThemeContextData);

const STORAGE_KEY = 'themeFGCTApp';

export const ThemeProvider: React.FC<IThemeProps> = ({ children }) => {

  const [themeName, setThemeName] = useState<IThemeName>('light');
  useEffect(() => {
    const getThemeStorage = async () => {
      const value = await AsyncStorage.getItem(STORAGE_KEY) as IThemeName | null;
      if (value) {
        setThemeName(value);
      }
    };
    getThemeStorage();
  }, []);

  const toggleTheme = useCallback(async () => {
    const newThemeName = themeName === 'light' ? 'dark' : 'light';
    await AsyncStorage.setItem(STORAGE_KEY, newThemeName);
    setThemeName(newThemeName);
  }, [themeName]);

  const theme = useMemo(() => {
    if (themeName === 'light'){
      return LightTheme;
    }
    return DarkTheme;
  }, [themeName]);

  return (
    <ThemeContext.Provider value={{ themeName, toggleTheme, theme }}>
      <GluestackUIProvider mode={theme.name}>
        {children}
      </GluestackUIProvider>
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => useContext(ThemeContext);
