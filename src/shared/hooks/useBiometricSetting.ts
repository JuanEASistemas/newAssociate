import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useBiometricSetting = () => {
  const [biometricEnabled, setBiometricEnabled] = useState<boolean | null>(null);

  // Carrega o estado salvo
  useEffect(() => {
    loadBiometricSetting();
  }, []);

  const loadBiometricSetting = async () => {
    try {
      const savedSetting = await AsyncStorage.getItem('biometric-setting');
      setBiometricEnabled(savedSetting === 'true');
    } catch (error) {
      console.error('Erro ao carregar configuração de biometria:', error);
      setBiometricEnabled(false);
    }
  };

  const saveBiometricSetting = async (enabled: boolean) => {
    try {
      await AsyncStorage.setItem('biometric-setting', enabled.toString());
      setBiometricEnabled(enabled);
    } catch (error) {
      console.error('Erro ao salvar configuração de biometria:', error);
      throw error;
    }
  };

  const toggleBiometric = async (enabled: boolean) => {
    await saveBiometricSetting(enabled);
  };

  return {
    biometricEnabled,
    toggleBiometric,
    isLoading: biometricEnabled === null,
  };
};
