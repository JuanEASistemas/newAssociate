import React from 'react';

import { ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Box,  Center, Image, Text } from '@/shared/components';
import { ButtonForm } from '@/shared/forms';
import { useThemeContext } from '@/shared/contexts';

export const CheckInScreen = () => {
  const { theme } = useThemeContext();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  // Função para navegar para a próxima tela (lista de clubes)
  const handleStart = () => {
    navigation.navigate('Check-in Club');
  };
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    textColorPrimary:{
      color: theme.colors.primary,
    },
  });
  return (
    <ScrollView className="flex-1 px-6">
      <Center style={styles.container} className="flex-1 w-full h-full justify-start items-center">
        <Box className="w-full p-6 bg-transparent justify-center items-center">
          <Text style={styles.textColorPrimary} className="font-bolder text-2xl text-center">Bem-vindo ao Sistema de</Text>
          <Text style={styles.textColorPrimary} className="font-bolder text-4xl mt-2 text-center"> Check-in</Text>
        </Box>
        <Box className="h-[230px] w-full justify-center items-center">
            <Image source={require('@assets/images/checkin.png')} className="w-[240px] h-[240px]" resizeMode="contain" />
        </Box>
        <Box className="w-full px-6 bg-transparent justify-center items-center">
          <Text className="mt-2 text-lg text-center">Para registrar sua presença em eventos esportivos, utilizaremos a **localização por GPS** e a **câmera** para aprovação facial.</Text>
          <Text className="pt-4 text-lg text-center">É rápido e seguro, garantindo a sua presença em conformidade com as normas regulamentares.</Text>
        </Box>
        <Box className="w-full py-6 bottom-0 bg-transparent justify-cente items-center">
          <ButtonForm title="" Text="Fazer Check-in" Color="primary"  onPress={handleStart} />
        </Box>
      </Center>
    </ScrollView>
  );
};


