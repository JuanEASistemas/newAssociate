import { createNavigationContainerRef } from '@react-navigation/native';

import { RootStackParamList } from '@/shared/types';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

// 3. Função de navegação com tipagem segura
export function navigate<RouteName extends keyof RootStackParamList>(
  ...args: undefined extends RootStackParamList[RouteName]
    ? [screen: RouteName] | [screen: RouteName, params: RootStackParamList[RouteName]]
    : [screen: RouteName, params: RootStackParamList[RouteName]]
) {
  if (navigationRef.isReady()) {
    // @ts-ignore
    navigationRef.navigate(...args);
  }
}

// 4. Funções adicionais úteis
export function goBack() {
  if (navigationRef.isReady()) {
    navigationRef.goBack();
  }
}

export function resetToMainTabs() {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  }
}
