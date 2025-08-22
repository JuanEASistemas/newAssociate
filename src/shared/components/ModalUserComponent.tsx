import { Box, HStack, Icon, Image, Modal, ModalBackdrop, ModalContent, Pressable, VStack } from '@/shared/components/ui';
import { Environment } from '@/shared/config';
import { MyText } from '@/shared/components/myComponents';
import { ChartLine, FingerprintIcon, LogOutIcon, ScanFaceIcon } from 'lucide-react-native';
import { useAuthContext, useThemeContext } from '../contexts';
import { Platform } from 'react-native';
import { BiometricSwitch } from './BiometricSwitchComponent';

export const ModalUserComponent = ({ isOpen, handleClose }: { isOpen: boolean; handleClose: () => void }) => {
  const { theme } = useThemeContext();
  const { user, logout } = useAuthContext();

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg">
      <ModalBackdrop />
      <ModalContent className="absolute top-20 justify-center items-center py-10 rounded-2xl" style={{ backgroundColor: theme.colors.paper }}>
        <VStack space="lg" className="justify-center items-center">
          <Box className="rounded-full h-28 w-28">
            <Image
              className="rounded-full w-full h-full"
              source={{ uri: `${Environment.AMBIENT === '1' ? Environment.URL_CDN : Environment.URL_CDN_SANDBOX}/avatar/${user?.avatar}` }}
            />
          </Box>
          <MyText title={`${user?.name}`} isBold sized="xl" isText />
        </VStack>
        <VStack space="2xl" className="w-full mt-10">
          <Pressable>
            <HStack>
              <Icon as={Platform.OS === 'ios' ? ScanFaceIcon : FingerprintIcon} />
              <BiometricSwitch />
              <MyText title={`Utilizar ${Platform.OS === 'ios' ? 'faceID' : 'Biometria'}`} sized="xl" isText />
            </HStack>
          </Pressable>
          <Pressable>
            <HStack space="sm" className="items-center">
              <Icon as={ChartLine} size="xl" />
              <MyText title="Minhas estatísticas" sized="lg" isText />
            </HStack>
          </Pressable>
          <Pressable onPress={logout}>
            <HStack space="sm" className="items-center">
              <Icon as={LogOutIcon} size="xl" color={theme.colors.error} />
              <MyText title="Sair" sized="lg" isBold isError />
            </HStack>
          </Pressable>
        </VStack>
      </ModalContent>
    </Modal>
  );
};
