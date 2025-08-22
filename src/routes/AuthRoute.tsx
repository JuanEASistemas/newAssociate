import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ScreenLogin } from '@/screens';

const Stack = createNativeStackNavigator();

export const AuthRoute = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={ScreenLogin} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
};
