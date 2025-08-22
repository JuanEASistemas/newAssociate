import { useThemeContext } from '@/shared/contexts';



export const useLogoFullImg = () => {
  const { themeName } = useThemeContext();
  return themeName === 'dark' ? require('@assets/images/logo-fgct-dark.png') : require('@assets/images/logo-fgct-light.png');
};
