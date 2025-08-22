import { TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';
import { BottomTabBarProps, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
//import { useLinkBuilder } from '@react-navigation/native';
import { Calendar1Icon, DoorOpenIcon, HomeIcon, ReceiptTextIcon, ScanFaceIcon } from 'lucide-react-native';

import { CalendarScreen, HomeScreen, ServicesScreen, SportScreen } from '@/screens';
import { Icon, MyText, Pressable } from '@/shared/components';
import { useThemeContext } from '@/shared/contexts';
import { Header, Main } from '@/shared/layouts';

import { CheckInRoute } from './CheckInRoute';

const Tab = createBottomTabNavigator();

function MyTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { theme } = useThemeContext();
  //const { buildHref } = useLinkBuilder();

  return (
    <View className="elevation-sm flex flex-row justify-center items-center h-20 px-4" style={{ backgroundColor: theme.colors.card }}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = typeof options.tabBarLabel === 'string' ? options.tabBarLabel : typeof options.title === 'string' ? options.title : route.name;

        const isFocused = state.index === index;

        const icon = {
          Home: (props: any) => <Ionicons name={isFocused ? 'home' : 'home-outline'} {...props} />,
          Calendário: (props: any) => <Ionicons name={isFocused ? 'today' : 'today-outline'} {...props} />,
          Serviços: (props: any) => <Ionicons name={isFocused ? 'document-text' : 'document-text-outline'} {...props} />,
          Esporte: (props: any) => <Ionicons name={isFocused ? 'trophy' : 'trophy-outline'} {...props} />,
        };

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const validRouteNames = ['Home', 'Calendário', 'Serviços', 'Esporte'] as const;
        type TabRouteName = (typeof validRouteNames)[number];

        const routeName: TabRouteName = validRouteNames.includes(route.name as TabRouteName) ? (route.name as TabRouteName) : 'Home';

        if (route.name === 'Check-in') {
          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.8}
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                flex: 1,
                borderRadius: 100,
              }}
            >
              <View
                className="justify-center items-center mb-1 rounded-full p-2"
                style={{
                  backgroundColor: isFocused ? theme.colors.primary : theme.colors.card,
                  borderRadius: 100,
                  borderWidth: 2,
                  borderColor: isFocused ? theme.colors.primary : theme.colors.font,
                }}
              >
                <Icon as={ScanFaceIcon} color={isFocused ? theme.colors.card : theme.colors.font} style={{ height: 28, width: 28 }} />
              </View>
            </TouchableOpacity>
          );
        }

        return (
          <Pressable key={route.key} className="flex-1 justify-center items-center" onPress={onPress}>
            <View className="justify-center items-center">
              <Icon
                as={() =>
                  icon[routeName]({
                    color: isFocused ? theme.colors.primary : theme.colors.font,
                    size: 22,
                  })
                }
                color={theme.colors.font}
              />
              <MyText title={label} color={isFocused ? theme.colors.primary : theme.colors.font} sized="xs" />
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

export const AppRoute = () => {
  return (
    <Tab.Navigator tabBar={props => <MyTabBar {...props} />}>
      <Tab.Screen name="Home" component={HomeScreen} options={{ header: () => <Header title="Home" /> }} />
      <Tab.Screen name="Esporte" component={SportScreen} options={{ header: () => <Header title="Esporte" /> }} />
      <Tab.Screen name="Check-in" component={CheckInRoute} options={{ header: () => <Header title="Check-in" /> }} />
      <Tab.Screen name="Calendário" component={CalendarScreen} options={{ header: () => <Header title="Calendário" /> }} />
      <Tab.Screen name="Serviços" component={ServicesScreen} options={{ header: () => <Header title="Serviços" /> }} />
    </Tab.Navigator>
  );
};
