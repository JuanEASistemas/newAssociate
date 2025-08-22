import { Center } from '@/shared/components';

import { useThemeContext } from '../contexts';
import { ScrollView } from 'react-native';

export const Main = ({ children, scroll }: { children: React.ReactNode; scroll?: boolean }) => {
  const { theme } = useThemeContext();
  return (
    <Center className="flex-1 rounded-tl-[12px]" style={{ backgroundColor: theme.colors.background }}>
      {scroll !== false ? <ScrollView>{children}</ScrollView> : <>{children}</>}
    </Center>
  );
};
