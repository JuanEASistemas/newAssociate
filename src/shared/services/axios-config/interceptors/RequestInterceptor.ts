import AsyncStorage from '@react-native-async-storage/async-storage';
import { InternalAxiosRequestConfig } from 'axios';

import { Environment } from '@/shared/config';

export const requestInterceptor = async (config: InternalAxiosRequestConfig) => {
  const authorization = await AsyncStorage.getItem(Environment.CLIENT_ID);
  if (authorization && authorization !== 'undefined') {
    config.headers['Authorization'] = `Bearer ${authorization}`;
  }

  return config;
};
