import { useConnectContext, useThemeContext } from '@/shared/contexts';
import * as Progress from 'react-native-progress';
import React from 'react';
import { Center, HStack, Image, VStack } from '@/shared/components';
import { MyText } from './myComponents';

interface IConnectProps {
  children: React.ReactNode;
}

export const ConnectComponent: React.FC<IConnectProps> = ({ children }) => {
  const { theme } = useThemeContext();
  const { isConnected } = useConnectContext();

  if (isConnected === true) {
    return <>{children}</>;
  }

  if (isConnected === false) {
    return (
      <Center className="h-full w-full" style={{ backgroundColor: theme.colors.background }}>
        <VStack space="xl" className="justify-center items-center relative">
          <Image source={require('@assets/images/logo-color-lg.png')} className="h-20 w-16" alt="RS Shooting logo" />
          <MyText title="Erro ao Conectar" isError />
        </VStack>
      </Center>
    );
  }

  return (
    <Center className="h-full w-full" style={{ backgroundColor: theme.colors.background }}>
      <VStack space="xl" className="justify-center items-center relative">
        <Image source={require('@assets/images/logo-color-lg.png')} className="h-20 w-16" alt="RS Shooting logo" />
        <HStack>
          <Progress.CircleSnail color={theme.colors.primary} size={25} thickness={3} />
          <MyText title="Conectando" sized="lg" classStyle="ml-2" />
        </HStack>
      </VStack>
    </Center>
  );
};
