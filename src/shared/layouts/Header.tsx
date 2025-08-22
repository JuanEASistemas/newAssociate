import { useState } from 'react';
import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetDragIndicator,
  ActionsheetDragIndicatorWrapper,
  Avatar,
  AvatarImage,
  Box,
  HStack,
  Icon,
  Image,
  ModalUserComponent,
  Pressable,
  VStack,
} from '@/shared/components';
import { Environment } from '@/shared/config';
import { useAuthContext, useThemeContext } from '@/shared/contexts';
import { BellIcon, MoonIcon, SunIcon, ChartLine, LogOutIcon } from 'lucide-react-native';
import { MyText } from '@/shared/components/myComponents';
import { TouchableOpacity } from 'react-native';

export const Header = ({ title }: { title: string }) => {
  const { theme, toggleTheme } = useThemeContext();
  const { user, logout } = useAuthContext();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleLogout = () => {
    handleClose();
    logout();
  };

  return (
    <>
      <VStack className="h-32 w-full justify-center items-center elevation-sm" style={{ backgroundColor: theme.colors.card }}>
        <Box className=" h-10 w-full"></Box>
        <HStack className="flex-1 justify-between items-enceter w-full px-4" style={{ backgroundColor: theme.colors.card }}>
          <HStack space="lg" className="justify-center items-center">
            <Image source={require('@assets/images/logo-color-lg.png')} className="w-16 h-16" />
            <MyText title={title} isBold color={theme.colors.textPrimary} sized="lg" />
          </HStack>
          <HStack space="lg" className="justify-center items-center">
            <Pressable onPress={toggleTheme} className=" h-12 w-6 justify-center items-center">
              <Icon as={theme.name === 'light' ? MoonIcon : SunIcon} color={theme.colors.textPrimary} />
            </Pressable>
            <Pressable className="h-12 w-6 justify-center items-center">
              <Icon as={BellIcon} color={theme.colors.textPrimary} />
            </Pressable>
            <Pressable onPress={handleOpen}>
              <Avatar>
                <AvatarImage
                  className="w-full h-full"
                  source={{ uri: `${Environment.AMBIENT === '1' ? Environment.URL_CDN : Environment.URL_CDN_SANDBOX}/avatar/${user?.avatar}` }}
                />
              </Avatar>
            </Pressable>
          </HStack>
        </HStack>
      </VStack>
      {isOpen && <ModalUserComponent isOpen={isOpen} handleClose={handleClose} />}
    </>
  );
};
