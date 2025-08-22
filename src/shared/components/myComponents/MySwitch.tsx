import React, { useEffect, useRef } from 'react';

import { Animated, TouchableOpacity, View } from 'react-native';

import { MoonIcon, SunIcon } from 'lucide-react-native';

import { Icon } from '@/shared/components';
import { useThemeContext } from '@/shared/contexts';

export const MySwitch = React.memo(() => {
  const { theme, toggleTheme } = useThemeContext();

  const animation = useRef(new Animated.Value(theme.name === 'dark' ? 26 : 0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: theme.name === 'dark' ? 26 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <TouchableOpacity
      className="justify-center items-center h-[28px] w-[51px] rounded-full"
      style={{ backgroundColor: theme.colors.backdrop }}
      onPress={toggleTheme}>
      <View className="flex-row justify-between items-center w-full h-full rounded-full">
        <Animated.View
          className="w-[20px] h-[20px] rounded-full items-center justify-center absolute left-[3]"
          style={{
            transform: [{ translateX: animation }],
            backgroundColor: theme.colors.background,
            borderWidth: theme.name === 'light' ? 1 : 0,
            borderColor: theme.colors.backdrop,
          }}>
          <Icon as={theme.name === 'light' ? SunIcon : MoonIcon} color={theme.colors.backdrop} />
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
});
