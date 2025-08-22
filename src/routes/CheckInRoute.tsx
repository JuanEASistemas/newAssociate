import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CheckInClubScreen, CheckInFacialScreen, CheckInMapScreen, CheckInScreen } from '@/screens';

const Stack = createNativeStackNavigator();

export const CheckInRoute = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Check-in" component={CheckInScreen} />
      <Stack.Screen name="Check-in Club" component={CheckInClubScreen} />
      <Stack.Screen name="Check-in Map" component={CheckInMapScreen} />
      <Stack.Screen name="Check-in Facial" component={CheckInFacialScreen} />
    </Stack.Navigator>
  );
};
