import React, { useCallback, useState } from 'react';

import { GestureResponderEvent, KeyboardTypeOptions, NativeSyntheticEvent, TextInputFocusEventData } from 'react-native';

import { Icon, Input, InputField, InputSlot } from '@/shared/components';
import { useThemeContext } from '@/shared/contexts';


export const MyInput = React.memo(
  ({
    handleIconRight,
    isCPF,
    isError,
    isDisabled,
    nameIconLeft,
    nameIconRight,
    isSecure,
    autoFocus,
    placeholder,
    keyboardType,
    onChangeText,
    value,
    onFocus,
    onBlur,
  }: {
    handleIconLeft?: (event?: GestureResponderEvent) => void;
    handleIconRight?: (event?: GestureResponderEvent) => void;
    isCPF?: boolean;
    isError?: boolean;
    isDisabled?: boolean;
    nameIconLeft?: any;
    nameIconRight?: any;
    isSecure?: boolean;
    autoFocus?: boolean;
    placeholder?: string;
    keyboardType?: KeyboardTypeOptions;
    onChangeText: (text: string) => void;
    value?: string;
    onFocus?: any;
    onBlur?: any;
  }) => {
    const { theme } = useThemeContext();
    const [isFocus, setIsFocus] = useState<boolean>(false);

    const handleTextChange = useCallback(
      (text: string) => {
        const formatted = text;
        onChangeText(formatted);
      },
      [onChangeText],
    );

    const handleFocus = useCallback(
      (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
        setIsFocus(true);
        onFocus?.(e);
      },
      [onFocus],
    );

    const handleBlur = useCallback(
      (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
        setIsFocus(false);
        onBlur?.(e);
      },
      [onBlur],
    );

    return (
      <Input
        className="h-14 w-full elevation-sm rounded-xl"
        isDisabled={isDisabled}
        style={{
          borderColor: isFocus && !isError ? theme.colors.primary : isError ? theme.colors.error : theme.colors.background,
          backgroundColor: theme.colors.background,
        }}>
        {nameIconLeft && (
          <InputSlot className="h-full justify-center items-center pl-4">
            <Icon as={nameIconLeft} color={isFocus && !isError ? theme.colors.primary : isError ? theme.colors.error : theme.colors.placeholder} />
          </InputSlot>
        )}
        <InputField
          className="font-medium"
          style={{
            color: isFocus ? theme.colors.backdrop : isError ? theme.colors.error : theme.colors.placeholder,
            paddingTop: 2,
            fontSize: 12.5,
          }}
          secureTextEntry={isSecure}
          autoFocus={autoFocus}
          placeholder={placeholder}
          keyboardType={keyboardType}
          maxLength={isCPF ? 14 : undefined}
          placeholderTextColor={theme.colors.primary}
          value={value}
          onChangeText={handleTextChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        {nameIconRight && (
          <InputSlot className="h-full justify-center items-center pr-4" onPress={handleIconRight}>
            <Icon as={nameIconRight} color={isFocus && !isError ? theme.colors.primary : isError ? theme.colors.error : theme.colors.placeholder} />
          </InputSlot>
        )}
      </Input>
    );
  },
);
