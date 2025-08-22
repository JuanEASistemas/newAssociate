import { Text, View } from 'react-native';

import { BellIcon, MoonIcon, SunIcon } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AlertIcon, Avatar, AvatarImage, Box, Button, ButtonIcon, HStack, Icon, Image, MyText, Pressable, VStack } from '@/shared/components';
import { Environment } from '@/shared/config';
import { useAuthContext, useThemeContext } from '@/shared/contexts';
import { Main } from '@/shared/layouts';

export const HomeScreen = () => {
  const { theme, toggleTheme } = useThemeContext();
  const { user } = useAuthContext();
  return (
    <Main>
      <MyText title="Home" />
    </Main>
  );
};
