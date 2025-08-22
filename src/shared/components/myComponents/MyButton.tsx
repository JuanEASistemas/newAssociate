import React from 'react';

import { TouchableOpacity } from 'react-native';

import { MyText, Spinner } from '@/shared/components';
import { useThemeContext } from '@/shared/contexts';

export const MyButton = React.memo(
  ({ onPress, title, isLoading, isDisabled }: { onPress: () => void; title: string; isLoading?: boolean; isDisabled?: boolean }) => {
    const { theme } = useThemeContext();
    return (
      <TouchableOpacity
        onPress={onPress}
        className="h-14 rounded-xl w-full justify-center items-center"
        disabled={isDisabled}
        style={{ backgroundColor: theme.colors.primary, opacity: isDisabled ? 0.7 : 1 }}>
        {isLoading ? (
          <Spinner color={theme.colors.background} />
        ) : (
          <MyText isBold color={theme.colors.background} title={title} classStyle="uppercase w-full text-center" />
        )}
      </TouchableOpacity>
    );
  },
);
