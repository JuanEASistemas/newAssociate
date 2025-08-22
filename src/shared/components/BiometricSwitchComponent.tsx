import React from 'react';
import { HStack, MyText, Switch, VStack } from '@/shared/components';
import { useBiometricSetting } from '@/shared/hooks/useBiometricSetting';
import { Fingerprint, ScanFaceIcon } from 'lucide-react-native';
import { Alert, ActivityIndicator, Platform } from 'react-native';
import { useThemeContext } from '../contexts';

interface BiometricSwitchProps {
  onToggle?: (enabled: boolean) => void;
  showLabel?: boolean;
}

export const BiometricSwitch: React.FC<BiometricSwitchProps> = ({ onToggle, showLabel = true }) => {
  const { theme } = useThemeContext();
  const { biometricEnabled, toggleBiometric, isLoading } = useBiometricSetting();

  const handleToggle = async (enabled: boolean) => {
    try {
      await toggleBiometric(enabled);

      if (onToggle) {
        onToggle(enabled);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível alterar a configuração de biometria.');
    }
  };

  if (isLoading) {
    return (
      <HStack className="items-center">
        <ActivityIndicator size="small" />
        <MyText title="Carregando..." classStyle="text-gray-500 ml-2" />
      </HStack>
    );
  }

  return (
    <HStack className="justify-between items-center">
      {showLabel && (
        <HStack space="md" className="items-center flex-1">
          {Platform.OS === 'ios' ? <ScanFaceIcon size={20} color="#6B7280" /> : <Fingerprint size={20} color="#6B7280" />}

          <VStack>
            <MyText title="Usar biometria" classStyle="font-medium text-gray-700" />
            <MyText title="Login com digital/facial" classStyle="text-sm text-gray-500" />
          </VStack>
        </HStack>
      )}

      <Switch
        value={biometricEnabled || false}
        onValueChange={handleToggle}
        trackColor={{ false: theme.colors.cardShadow, true: theme.colors.primary }}
        thumbColor={theme.colors.card}
      />
    </HStack>
  );
};
