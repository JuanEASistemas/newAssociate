import React from 'react';

import { Text } from '@/shared/components';
import { useThemeContext } from '@/shared/contexts';

export const MyText = React.memo(
  ({
    title,
    isBold,
    isItalic,
    sized,
    lines,
    isEtc,
    classStyle,
    styled,
    isText,
    isError,
    color,
  }: {
    title: string;
    isBold?: boolean;
    isItalic?: boolean;
    sized?: any;
    lines?: number;
    isEtc?: boolean;
    classStyle?: any;
    styled?: any;
    isText?: boolean;
    isError?: boolean;
    color?: string;
  }) => {
    const { theme } = useThemeContext();

    let fontClass = 'font-medium';
    if (isBold && isItalic) fontClass = 'font-bolditalic';
    else if (isBold) fontClass = 'font-bolder';
    else if (isItalic) fontClass = 'font-mediumitalic';

    return (
      <Text
        style={[
          styled,
          {
            color: isText ? theme.colors.textPrimary : isError ? theme.colors.error : color,
          },
        ]}
        className={`${fontClass} ${classStyle}`}
        size={sized}
        numberOfLines={lines}
        ellipsizeMode={isEtc && lines && lines >= 2 ? 'tail' : undefined}
      >
        {title}
      </Text>
    );
  },
);
