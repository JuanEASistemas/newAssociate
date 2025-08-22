import AsyncStorage from '@react-native-async-storage/async-storage';

import { IUser } from '@/shared/types';

export async function setUserLocalStorage(user: IUser | null) {
  if (user) await AsyncStorage.setItem('easui', JSON.stringify(user));
  else await AsyncStorage.removeItem('easui');
}

export async function getUserLocalStorage() {
  const json = await AsyncStorage.getItem('easui');
  if (!json) {
    return null;
  }
  const user = JSON.parse(json);
  return user ?? null;
}
