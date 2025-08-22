import React, { useState, useCallback } from 'react';
import { StyleSheet, ButtonProps } from 'react-native';

import { Skeleton, Button, ButtonText, ButtonIcon, ButtonSpinner } from '@/shared/components';
import { useThemeContext } from '@/shared/contexts';

type IconType = React.ComponentType<any> | React.ReactElement;

interface IButtonForm extends ButtonProps {
  isLoading?: boolean;
  Text?: string;
  Color: 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error' | 'negative' | 'default';
  Size?: 'small' | 'medium' | 'large';
  Variant?: 'outline' | 'solid';
  Icon?: IconType;
  PositionIcon?: 'left' | 'right';
  children?: React.ReactNode;
}

export const ButtonForm = React.memo<IButtonForm>(({ children, isLoading, Text, Color, Size, Variant, Icon, PositionIcon = 'left', onPress, ...props }) => {
  const { theme } = useThemeContext();
  const [isPressing, setIsPressing] = useState(false);

  const colorBackground = (() => {
    switch (Color) {
      case 'primary': return theme.colors.primary;
      case 'secondary': return theme.colors.secondary;
      case 'success': return theme.colors.success;
      case 'info': return theme.colors.info;
      case 'warning': return theme.colors.warning;
      case 'error': return theme.colors.error;
      case 'negative': return theme.colors.default;
      case 'default': return theme.colors.default;
      default: return theme.colors.primary;
    }
  })();

  const colorText = (() => {
    switch (Color) {
      case 'primary': return theme.colors.contrastPrimary;
      case 'secondary': return theme.colors.contrastSecondary;
      case 'success': return theme.colors.contrastSuccess;
      case 'info': return theme.colors.contrastInfo;
      case 'warning': return theme.colors.contrastWarning;
      case 'error': return theme.colors.contrastError;
      case 'negative': return theme.colors.textPrimary;
      case 'default': return theme.colors.textPrimary;
      default: return theme.colors.contrastPrimary;
    }
  })();

    const fontSize = (() => {
      switch (Size) {
        case 'small': return 12;
        case 'medium': return 14;
        case 'large': return 18;
        default: return 14;
      }
    })();

    const paddingButton = (() => {
      switch (Size) {
        case 'small': return 'px-3 py-3';
        case 'medium': return 'px-5 py-4';
        case 'large': return 'px-7 py-6';
        default: return 'px-5 py-4';
      }
    })();

  const styles =  StyleSheet.create({
    actionButton: {
      backgroundColor: props.disabled ? 'transparent' : (Variant === undefined || Variant === 'solid' ? colorBackground : 'initial'),
      borderColor: props.disabled ? '#9fa8b5' : (Variant === undefined || Variant === 'outline' ? colorBackground : 'initial'),
      shadowColor: theme.colors.shadow,
    },
    buttonText: {
        color: props.disabled ? '#9fa8b5' : colorText,
        fontWeight: 'bold',
        fontSize: fontSize,
        textAlign: 'center',
    },
  });

  const renderIcon = (isButtonLoading: boolean) => {
    if (!Icon) {return null}
    if (isButtonLoading) {
      return <ButtonSpinner />;
    }
    if (React.isValidElement(Icon)) {
      return <ButtonIcon as={() => Icon} className="ml-2" />;
    }
    return <ButtonIcon as={Icon} className="ml-2" />;
  };

  const handlePress = useCallback(async (event:any) => {
    if (onPress) {
      setIsPressing(true);
      await Promise.resolve(onPress(event));
      setIsPressing(false);
    }
  }, [onPress]);

  const buttonIsDisabled = isLoading || props.disabled || isPressing;
  const showSpinnerLeft = isPressing && Icon && PositionIcon === 'left';
  const showSpinnerRight = isPressing && Icon && PositionIcon === 'right';

  return (
    <>
      {isLoading ? (
        <Skeleton variant="sharp" className="h-[20px]" />
      ):(
        <Button
          className={`
            h-auto w-auto 
            ${paddingButton}
            rounded-xl 
            shadow-lg flex-row items-center justify-center
          `}
          style={styles.actionButton}
          onPress={onPress ? handlePress : undefined}
          disabled={buttonIsDisabled}
          variant={!props.disabled ? (Variant ? Variant : 'solid') : 'outline'}
          {...props}
        >
          {showSpinnerLeft && (
            <ButtonSpinner />
          )}
          {Icon && PositionIcon === 'left' && !showSpinnerLeft && renderIcon(isPressing)}
          {Text && (
            <ButtonText style={styles.buttonText} className="font-medium text-sm ml-2">
              {Text}
            </ButtonText>
          )}
          {children}
          {showSpinnerRight && (
            <ButtonSpinner />
          )}
          {Icon && PositionIcon === 'right' && !showSpinnerRight && renderIcon(isPressing)}
        </Button>
      )}
    </>
  );
});
