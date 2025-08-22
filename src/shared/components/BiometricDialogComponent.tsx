import React, { useState } from 'react';
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
  Button,
  ButtonText,
  MyText,
  VStack,
  HStack,
  Radio,
  RadioGroup,
  RadioIndicator,
  RadioIcon,
  RadioLabel,
  CircleIcon,
} from '@/shared/components';
import { useThemeContext } from '@/shared/contexts';
import { Fingerprint, ScanFaceIcon, Smartphone } from 'lucide-react-native';
import { ActivityIndicator, Platform } from 'react-native';

interface BiometricDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (useBiometric: boolean) => void;
  isLoading?: boolean;
}

export const BiometricDialogComponent: React.FC<BiometricDialogProps> = ({ isOpen, onClose, onConfirm, isLoading = false }) => {
  const { theme } = useThemeContext();
  const [selectedOption, setSelectedOption] = useState<'biometric' | 'manual'>('biometric');

  const handleConfirm = () => {
    // 'biometric' = true, 'manual' = false
    onConfirm(selectedOption === 'biometric');
  };

  if (isLoading) {
    return (
      <AlertDialog isOpen={isOpen} onClose={onClose}>
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogHeader className="items-center pb-4">
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <MyText title="Realizando login..." classStyle="text-xl font-bold text-center mt-4 text-gray-800" />
          </AlertDialogHeader>
          <AlertDialogBody>
            <MyText title="Aguarde enquanto finalizamos seu acesso." classStyle="text-gray-600 text-center" />
          </AlertDialogBody>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  return (
    <AlertDialog isOpen={isOpen} onClose={onClose} size="lg">
      <AlertDialogBackdrop />
      <AlertDialogContent>
        <AlertDialogHeader className="items-center pb-4">
          <MyText title="Login Bem-sucedido!" classStyle="text-xl font-bold text-center text-gray-800" />
        </AlertDialogHeader>

        <AlertDialogBody>
          <VStack space="lg">
            <MyText title="Como deseja fazer login da próxima vez?" classStyle="text-gray-600 text-center text-sm" />

            <RadioGroup value={selectedOption} onChange={setSelectedOption} className="space-y-3">
              {/* Opção de Biometria */}
              <Radio value="biometric" className="w-full">
                <HStack space="md" className="items-center flex-1 p-3 bg-gray-50 rounded-lg">
                  <RadioIndicator className="mr-2">
                    <RadioIcon as={CircleIcon} />
                  </RadioIndicator>
                  <HStack space="md" className="items-center flex-1">
                    {Platform.OS === 'ios' ? <ScanFaceIcon size={20} color={theme.colors.primary} /> : <Fingerprint size={20} color={theme.colors.primary} />}
                    <VStack className="flex-1">
                      <RadioLabel className="font-medium text-gray-800">{Platform.OS === 'ios' ? 'Usar Face ID' : 'Usar Biometria'}</RadioLabel>
                      <MyText title="Mais rápido e seguro" classStyle="text-xs text-gray-500" />
                    </VStack>
                  </HStack>
                </HStack>
              </Radio>

              {/* Opção Manual */}
              <Radio value="manual" className="w-full">
                <HStack space="md" className="items-center flex-1 p-3 bg-gray-50 rounded-lg">
                  <RadioIndicator className="mr-2">
                    <RadioIcon as={CircleIcon} />
                  </RadioIndicator>
                  <HStack space="md" className="items-center flex-1">
                    <Smartphone size={20} color={theme.colors.primary} />
                    <VStack className="flex-1">
                      <RadioLabel className="font-medium text-gray-800">Digitar usuário e senha</RadioLabel>
                      <MyText title="Login tradicional" classStyle="text-xs text-gray-500" />
                    </VStack>
                  </HStack>
                </HStack>
              </Radio>
            </RadioGroup>

            <MyText title="Você pode alterar esta escolha a qualquer momento nas configurações." classStyle="text-xs text-gray-500 text-center" />
          </VStack>
        </AlertDialogBody>
        <AlertDialogFooter>
          <HStack space="md" className="w-full mt-4">
            <Button variant="outline" onPress={onClose} className="flex-1">
              <ButtonText>Cancelar</ButtonText>
            </Button>
            <Button onPress={handleConfirm} className="flex-1">
              <ButtonText>Confirmar</ButtonText>
            </Button>
          </HStack>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
