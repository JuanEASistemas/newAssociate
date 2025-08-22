import { NavigationContainer } from '@react-navigation/native';

import { AppRoute, AuthRoute } from '@/routes';
import { useAuthContext } from '@/shared/contexts';
import { navigationRef } from '@/shared/utils';

export const MainRoute = () => {
  const { isAuthenticated } = useAuthContext();
  return <NavigationContainer ref={navigationRef}>{isAuthenticated ? <AppRoute /> : <AuthRoute />}</NavigationContainer>;
};
