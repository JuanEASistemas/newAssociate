// @/screens/ScreenLogin.tsx

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Alert, Image, Keyboard } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useAuthContext, useThemeContext } from '@/shared/contexts';
import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  BiometricDialogComponent,
  Button,
  ButtonIcon,
  ButtonText,
  Card,
  Center,
  HStack,
  MyButton,
  MyInput,
  MyText,
  VStack,
} from '@/shared/components';
import { useLogoFullImg } from '@/shared/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CircleUserRound, Eye, EyeOff, KeyRound, LogInIcon, RefreshCcwIcon, User } from 'lucide-react-native';

export const ScreenLogin = () => {
  const { theme } = useThemeContext();
  const logo = useLogoFullImg();
  const { login, validateCredentials, setBiometricCredentials, biometricLogin } = useAuthContext();

  const [isShow, setIsShow] = useState(false);
  const [isLoadingLogin, setIsLoadingLogin] = useState(false);
  const [isLoadingBiometric, setIsLoadingBiometric] = useState(false);
  const [hasBiometricSaved, setHasBiometricSaved] = useState(false);
  const [lastUsername, setLastUsername] = useState<string | null>(null);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showBiometricDialog, setShowBiometricDialog] = useState(false);
  const [loginValues, setLoginValues] = useState<{ username: string; password: string } | null>(null);
  const [isNewUser, setIsNewUser] = useState(true);

  const toggleShow = useCallback(() => setIsShow(prev => !prev), []);

  const loginValidationSchema = useMemo(() => {
    return yup.object().shape({
      username: yup.string().required('Este campo é obrigatório'),
      password: yup.string().min(6, 'A senha deve conter ao menos 6 caracteres').required('Este campo é obrigatório'),
    });
  }, []);

  // Carrega dados iniciais
  useEffect(() => {
    const loadData = async () => {
      try {
        const [savedUsername, savedPassword, lastUser] = await Promise.all([
          AsyncStorage.getItem('biometric-username'),
          AsyncStorage.getItem('biometric-password'),
          AsyncStorage.getItem('last-username'),
        ]);

        setHasBiometricSaved(!!(savedUsername && savedPassword));
        setLastUsername(lastUser);
        setIsNewUser(!lastUser);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      }
    };
    loadData();
  }, []);

  // Fecha modais se já estiver autenticado
  useEffect(() => {
    const checkAuth = async () => {
      const userStorageJson = await AsyncStorage.getItem('easui');
      if (userStorageJson && !showBiometricDialog && !showLoginForm) {
        setIsLoadingLogin(false);
      }
    };
    checkAuth();
  }, [showBiometricDialog, showLoginForm]);

  // Fecha login ao esconder teclado
  useEffect(() => {
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      if (showLoginForm) {
        setShowLoginForm(false);
      }
    });

    return () => {
      keyboardDidHideListener.remove();
    };
  }, [showLoginForm]);

  const handleBiometricLogin = useCallback(async () => {
    try {
      setIsLoadingBiometric(true);
      await biometricLogin();
    } catch (error) {
      console.log('Login biométrico cancelado ou falhou');
      setShowLoginForm(true);
    } finally {
      setIsLoadingBiometric(false);
    }
  }, [biometricLogin]);

  const handleBiometricDecision = useCallback(
    async (useBiometric: boolean) => {
      if (!loginValues) return;

      try {
        setIsLoadingLogin(true);

        // ✅ Agora sim: faz login real
        const loginSuccess = await login(loginValues.username, loginValues.password);

        if (!loginSuccess) {
          Alert.alert('Erro', 'Falha ao realizar login');
          return;
        }

        if (useBiometric) {
          await setBiometricCredentials(loginValues.username, loginValues.password);
          setHasBiometricSaved(true);
        }

        setShowBiometricDialog(false);
      } catch (error) {
        Alert.alert('Erro', 'Falha ao realizar login');
      } finally {
        setIsLoadingLogin(false);
      }
    },
    [loginValues, login, setBiometricCredentials],
  );

  const handleSubmit = useCallback(
    async (values: { username: string; password: string }) => {
      try {
        await loginValidationSchema.validate(values);
        setIsLoadingLogin(true);

        if (isNewUser) {
          // ✅ Só valida, não loga
          const isValid = await validateCredentials(values.username, values.password);

          if (isValid) {
            setLoginValues(values);
            setShowBiometricDialog(true);
          } else {
            Alert.alert('Erro', 'Usuário ou senha incorretos');
          }
        } else {
          // Usuário existente: faz login normal
          const success = await login(values.username, values.password);
          if (!success) {
            Alert.alert('Erro', 'Usuário ou senha incorretos');
          }
        }

        setIsLoadingLogin(false);
      } catch (error: any) {
        if (error.name === 'ValidationError') {
          Alert.alert('Erro de validação', error.message);
        } else {
          Alert.alert('Erro', 'Falha ao realizar login');
        }
        setIsLoadingLogin(false);
      }
    },
    [login, validateCredentials, isNewUser, loginValidationSchema],
  );

  const handleAccessAccount = useCallback(() => {
    if (hasBiometricSaved) {
      handleBiometricLogin();
    } else {
      setShowLoginForm(true);
    }
  }, [hasBiometricSaved, handleBiometricLogin]);

  const handleAccessDifferentAccount = useCallback(async () => {
    setShowLoginForm(true);
    setTimeout(async () => {
      await AsyncStorage.multiRemove(['last-username', 'biometric-username', 'biometric-password', 'easui']);
      setLastUsername(null);
      setHasBiometricSaved(false);
      setIsNewUser(true);
    }, 100);
  }, []);

  const handleCloseActionsheet = useCallback(() => {
    if (!isLoadingLogin) {
      setShowLoginForm(false);
      Keyboard.dismiss();
    }
  }, [isLoadingLogin]);

  const handleCloseBiometricDialog = useCallback(() => {
    if (!isLoadingLogin) {
      setShowBiometricDialog(false);
    }
  }, [isLoadingLogin]);

  const renderContent = () => {
    if (showLoginForm) return null;

    if (isNewUser) {
      return (
        <Button
          onPress={() => setShowLoginForm(true)}
          className="w-[80%] h-16 justify-start items-center rounded-xl"
          style={{ backgroundColor: theme.colors.primary }}
        >
          <HStack space="md" className="justify-start items-center">
            <ButtonIcon as={LogInIcon} style={{ height: 25, width: 25 }} />
            <VStack>
              <MyText title="Fazer meu login" classStyle="font-bold" color="#fff" sized="lg" />
            </VStack>
          </HStack>
        </Button>
      );
    } else {
      return (
        <VStack space="md" className="justify-center items-center w-[80%]">
          <Button onPress={handleAccessAccount} className="w-full h-16 justify-start items-center rounded-xl" style={{ backgroundColor: theme.colors.primary }}>
            <HStack space="md" className="justify-start items-center">
              <ButtonIcon as={CircleUserRound} style={{ height: 25, width: 25 }} />
              <VStack>
                <MyText title="Acessar como" classStyle="font-medium" sized="sm" color="#fff" />
                <MyText title={`${lastUsername}`} classStyle="font-bold" sized="md" color="#fff" />
              </VStack>
            </HStack>
          </Button>
          <Button
            onPress={handleAccessDifferentAccount}
            className="w-full h-16 justify-start items-center rounded-xl"
            style={{ backgroundColor: theme.colors.textSecondary }}
          >
            <HStack space="md" className="justify-start items-center">
              <ButtonIcon as={RefreshCcwIcon} style={{ height: 25, width: 25 }} />
              <VStack>
                <MyText title="Acessar outra conta" classStyle="font-bold" color="#fff" />
              </VStack>
            </HStack>
          </Button>
        </VStack>
      );
    }
  };

  return (
    <>
      <SafeAreaView className="flex-1 w-full" style={{ backgroundColor: theme.colors.background }}>
        <Center className="h-[10%] w-full justify-end">
          <Image source={logo} className="w-44 h-20" />
        </Center>
        <Center className="w-full h-[60%]">
          <Image source={require('@/shared/assets/images/free.png')} className="w-full h-full" resizeMode="cover" />
        </Center>
        <Center className="flex-1 justify-center items-center">{renderContent()}</Center>
        <Center>
          <HStack space="xs" className="w-full justify-center items-center h-10">
            <MyText title="Desenvolvido por" isBold isText sized="xs" />
            <Image source={require('@/shared/assets/images/eas.png')} className="w-4 h-4" />
            <MyText title="EASistemas © 2025" isBold isText sized="xs" />
          </HStack>
        </Center>
      </SafeAreaView>

      {/* Formulário de login */}
      <Actionsheet isOpen={showLoginForm} onClose={handleCloseActionsheet} snapPoints={[71]}>
        <ActionsheetBackdrop onPress={handleCloseActionsheet} />
        <ActionsheetContent>
          <Card className="w-full bg-white rounded-xl p-5" style={{ backgroundColor: theme.colors.card }}>
            <Formik initialValues={{ username: '', password: '' }} validationSchema={loginValidationSchema} onSubmit={handleSubmit}>
              {({ handleChange, handleSubmit, values, errors, touched, handleBlur, isValid }) => (
                <VStack space="md">
                  <MyInput
                    autoFocus
                    isError={!!(touched.username && errors.username)}
                    value={values.username}
                    onChangeText={handleChange('username')}
                    onBlur={handleBlur('username')}
                    placeholder="Digite seu CPF"
                    nameIconLeft={User}
                  />
                  <MyInput
                    isError={!!(touched.password && errors.password)}
                    value={values.password}
                    onChangeText={handleChange('password')}
                    onBlur={handleBlur('password')}
                    isSecure={!isShow}
                    nameIconLeft={KeyRound}
                    nameIconRight={isShow ? EyeOff : Eye}
                    handleIconRight={toggleShow}
                    placeholder="Digite sua senha"
                  />
                  <MyButton title="Acessar" onPress={handleSubmit} isLoading={isLoadingLogin} isDisabled={isLoadingLogin || !isValid} />
                  <Button onPress={handleCloseActionsheet} variant="link" className="mt-2" disabled={isLoadingLogin}>
                    <ButtonText className="text-gray-500">Cancelar</ButtonText>
                  </Button>
                </VStack>
              )}
            </Formik>
          </Card>
        </ActionsheetContent>
      </Actionsheet>

      {/* Diálogo de biometria */}
      <BiometricDialogComponent
        isOpen={showBiometricDialog}
        onClose={handleCloseBiometricDialog}
        onConfirm={handleBiometricDecision}
        isLoading={isLoadingLogin}
      />
    </>
  );
};
