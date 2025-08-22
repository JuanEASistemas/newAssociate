import { View } from 'react-native';

import { ArrowLeftCircle, ArrowLeftIcon, ArrowRightCircle, ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react-native';
import { Agenda, Calendar, CalendarProvider, CalendarUtils, LocaleConfig } from 'react-native-calendars';

import { Box, Icon, MyText, Text } from '@/shared/components';
import { useThemeContext } from '@/shared/contexts';
import { Main } from '@/shared/layouts';

LocaleConfig.locales['pt'] = {
  monthNames: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
  monthNamesShort: ['Jan.', 'Fev.', 'Março', 'Abril', 'Maio', 'Jun.', 'Jul.', 'Ago', 'Set.', 'Out.', 'Nov.', 'Dez.'],
  dayNames: ['Sábado', 'Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'],
  dayNamesShort: ['Dom.', 'Seg.', 'Ter.', 'Qua.', 'Qui.', 'Sex.', 'Sáb.'],
};

LocaleConfig.defaultLocale = 'pt';

export const CalendarScreen = () => {
  const { theme, themeName } = useThemeContext();
  const today = new Date().toISOString();
  /*
  const getDate = (count: number) => {
    const date = new Date(INITIAL_DATE);
    const newDate = date.setDate(date.getDate() + count);
    return CalendarUtils.getCalendarDateString(newDate);
  };
  */

  const vacation = { key: 'vacation', color: 'red', selectedDotColor: 'blue' };
  const massage = { key: 'massage', color: 'blue', selectedDotColor: 'blue' };
  const workout = { key: 'workout', color: 'green', name: 'Trap Americano' };

  return (
    <Main>
      <Box className="w-full">
        <Calendar
          key={`CalendarKey-${themeName}`}
          style={{ margin: 14, borderRadius: 20, padding: 6, elevation: 1 }}
          theme={{
            todayTextColor: theme.colors.primary,
            arrowColor: theme.colors.primary,
            textSectionTitleColor: theme.colors.font,
            calendarBackground: theme.colors.card,
            dayTextColor: theme.colors.textPrimary,
            textDisabledColor: theme.colors.textDisable,
            monthTextColor: theme.colors.font,
            textDayFontSize: 14,
            textDayHeaderFontSize: 12,
            textDayHeaderFontFamily: 'Poppins-Medium',
            textMonthFontFamily: 'Poppins-Medium',
            textDayFontFamily: 'Poppins-Medium',
          }}
          renderArrow={(direction) => {
            return (
              <View className="rounded-full p-2" style={{ backgroundColor: theme.colors.primary }}>
                <Icon as={direction === 'left' ? ChevronLeftIcon : ChevronRightIcon} color={theme.colors.card} />
              </View>
            );
          }}
          showSixWeeks
          enableSwipeMonths
          markedDates={{
            '2025-08-16': { marked: true, selectedColor: 'blue' },
            '2025-08-17': { marked: true },
            '2025-08-18': { marked: true, dotColor: 'red' },
          }}
        />
      </Box>
    </Main>
  );
};
