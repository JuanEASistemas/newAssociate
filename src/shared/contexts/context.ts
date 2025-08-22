import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMutation } from '@tanstack/react-query';
import { Alert } from 'react-native';
import { IAuthContextData, IAuthProviderProps, IUser, IAuth } from '@/shared/types';
import { AuthService } from '@/shared/services';
import { useToast } from '@/shared/components';
import ReactNativeBiometrics from 'react-native-biometrics';

export const AuthContext = createContext<IAuthContextData>({} as IAuthContextData);

export const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [accessAuth, setAccessAuth] = useState<boolean | null>(null);
  const toast = useToast();

  const setUserLocalStorage = async (value: IUser | null) => {
    if (value) {
      await AsyncStorage.setItem('easui', JSON.stringify(value));
    } else {
      await AsyncStorage.removeItem('easui');
    }
  };

  // Adicione estas funções no AuthProvider
  const removeBiometricCredentials = useCallback(async () => {
    try {
      await AsyncStorage.multiRemove(['biometric-username', 'biometric-password']);
    } catch (error) {
      console.error('Erro ao remover credenciais biométricas:', error);
      throw error;
    }
  }, []);

  const hasBiometricCredentials = useCallback(async (): Promise<boolean> => {
    try {
      const [username, password] = await Promise.all([AsyncStorage.getItem('biometric-username'), AsyncStorage.getItem('biometric-password')]);
      return !!(username && password);
    } catch (error) {
      console.error('Erro ao verificar credenciais biométricas:', error);
      return false;
    }
  }, []);

  const setBiometricCredentials = async (username: string, password: string) => {
    await AsyncStorage.setItem('biometric-username', username);
    await AsyncStorage.setItem('biometric-password', password);
  };

  const resetValues = useCallback(async () => {
    const currentUsername = user?.name;
    setUser(null);
    await AsyncStorage.removeItem('easui');
    setAccessAuth(false);

    if (currentUsername) {
      await AsyncStorage.setItem('last-username', currentUsername);
    }
  }, [user]);

  const { mutate: executeLogin } = useMutation({
    mutationFn: (authData: IAuth) => AuthService.auth(authData),
    onSuccess: data => {
      setUser(data?.item ?? null);
      setUserLocalStorage(data?.item ?? null);
      setAccessAuth(true);
    },
    onError: () => {
      showErrorToast();
      resetValues();
    },
  });

  const showErrorToast = useCallback(() => {
    Alert.alert('Algo deu errado! Por favor, verifique os campos preenchidos.');
  }, [toast]);

  const handleLogin = useCallback(
    async (username: string, password: string) => {
      const newAuth: IAuth = { username, password };
      executeLogin(newAuth);
      await AsyncStorage.setItem('last-username', username);
    },
    [executeLogin],
  );

  const handleLogout = useCallback(() => {
    resetValues();
  }, [resetValues]);

  const handleBiometricLogin = useCallback(async () => {
    try {
      const savedUsername = await AsyncStorage.getItem('biometric-username');
      const savedPassword = await AsyncStorage.getItem('biometric-password');

      if (!savedUsername || !savedPassword) {
        Alert.alert('Faça login com suas credenciais antes de usar a biometria.');
        return;
      }

      const isAuthenticated = await authenticate();

      if (!isAuthenticated) {
        Alert.alert('Falha na autenticação biométrica. Tente novamente.');
        return;
      }

      await handleLogin(savedUsername, savedPassword);
    } catch (error) {
      console.error('Erro no login biométrico:', error);
      Alert.alert('Erro ao tentar usar a biometria. Tente novamente.');
    }
  }, [handleLogin]);

  const authenticate = useCallback(async () => {
    const rnBiometrics = new ReactNativeBiometrics();

    try {
      const available = await rnBiometrics.isSensorAvailable();
      if (!available) {
        Alert.alert('Biometria não disponível');
        return false;
      }

      const result = await rnBiometrics.simplePrompt({ promptMessage: 'Autentique-se para acessar' });
      return result.success;
    } catch (error) {
      console.error('Erro ao autenticar com biometria:', error);
      return false;
    }
  }, []);

  useEffect(() => {
    const getStoredUser = async () => {
      try {
        const userStorageJson = await AsyncStorage.getItem('easui');
        if (userStorageJson) {
          const storedUser: IUser = JSON.parse(userStorageJson);
          setUser(storedUser);
          setAccessAuth(true);
        } else {
          resetValues();
        }
      } catch (e) {
        console.error('Falha ao carregar usuário', e);
        resetValues();
      }
    };
    getStoredUser();
  }, [resetValues]);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: accessAuth,
        user,
        login: handleLogin,
        logout: handleLogout,
        biometricLogin: handleBiometricLogin,
        setBiometricCredentials,
        removeBiometricCredentials,
        hasBiometricCredentials,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
