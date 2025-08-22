// @/shared/contexts/AuthProvider.tsx

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMutation } from '@tanstack/react-query';
import { Alert } from 'react-native';
import { IAuthContextData, IAuthProviderProps, IUser, IAuth, IAuthResponse } from '@/shared/types';
import { AuthService } from '@/shared/services';
import ReactNativeBiometrics from 'react-native-biometrics';

export const AuthContext = createContext<IAuthContextData>({} as IAuthContextData);

export const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [accessAuth, setAccessAuth] = useState<boolean | null>(null);

  const setUserLocalStorage = async (value: IUser | null) => {
    if (value) {
      await AsyncStorage.setItem('easui', JSON.stringify(value));
    } else {
      await AsyncStorage.removeItem('easui');
    }
  };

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
    // Somente redefina os valores se o usuário existir
    if (user) {
      const currentUsername = user?.name;
      setUser(null);
      setAccessAuth(false);
      await AsyncStorage.removeItem('easui');
      if (currentUsername) {
        await AsyncStorage.setItem('last-username', currentUsername);
      }
    }
  }, [user]); // Dependência apenas de `user` para garantir que o reset ocorra quando o usuário mudar

  // Mutação de login
  const { mutate: executeLogin } = useMutation({
    mutationFn: (authData: IAuth) => AuthService.auth(authData),
    onSuccess: data => {
      setUser(data?.item ?? null);
      setUserLocalStorage(data?.item ?? null);
      setAccessAuth(true);
    },
    onError: () => {
      resetValues();
    },
  });

  // Valida credenciais sem alterar estado global
  const validateCredentials = useCallback(async (username: string, password: string): Promise<boolean> => {
    try {
      const response: IAuthResponse = await AuthService.auth({ username, password });
      return response.status === 'success';
    } catch (error) {
      return false;
    }
  }, []);

  // Faz login real (salva usuário)
  const handleLogin = useCallback(
    async (username: string, password: string): Promise<boolean> => {
      return new Promise(resolve => {
        const newAuth: IAuth = { username, password };
        executeLogin(newAuth, {
          onSuccess: () => {
            AsyncStorage.setItem('last-username', username);
            resolve(true);
          },
          onError: () => {
            resolve(false);
          },
        });
      });
    },
    [executeLogin],
  );

  const handleLogout = useCallback(() => {
    resetValues();
  }, [resetValues]);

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

  const handleBiometricLogin = useCallback(async () => {
    try {
      const savedUsername = await AsyncStorage.getItem('biometric-username');
      const savedPassword = await AsyncStorage.getItem('biometric-password');

      if (!savedUsername || !savedPassword) {
        Alert.alert('Erro', 'Configure o login com suas credenciais antes de usar a biometria.');
        return;
      }

      const isAuthenticated = await authenticate();
      if (!isAuthenticated) {
        Alert.alert('Erro', 'Falha na autenticação biométrica.');
        return;
      }

      await handleLogin(savedUsername, savedPassword);
    } catch (error) {
      console.error('Erro no login biométrico:', error);
      Alert.alert('Erro', 'Não foi possível usar a biometria.');
    }
  }, [handleLogin, authenticate]);

  useEffect(() => {
    const getStoredUser = async () => {
      try {
        const userStorageJson = await AsyncStorage.getItem('easui');
        if (userStorageJson) {
          const storedUser: IUser = JSON.parse(userStorageJson);
          setUser(storedUser);
          setAccessAuth(true); // Marca como autenticado se encontrar o usuário
        } else {
          setUser(null); // Defina null se não encontrar
          setAccessAuth(false); // Garantir que o estado de acesso seja definido
        }
      } catch (e) {
        console.error('Falha ao carregar usuário', e);
        setUser(null); // Defina null em caso de erro
        setAccessAuth(false);
      }
    };

    getStoredUser(); // Carregar usuário apenas uma vez na montagem do componente
  }, []); // O useEffect agora é executado apenas uma vez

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
        validateCredentials,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
