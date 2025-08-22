import { useEffect } from 'react';
import { Center, Box, Text, CheckinClubComponent } from '@/shared/components';
import { StyleSheet, ScrollView } from 'react-native';
import KeepAwake from 'react-native-keep-awake';
import * as Progress from 'react-native-progress';
import { useThemeContext } from '@/shared/contexts';
import { HappeningService } from '@/shared/services';
import { useQuery } from '@tanstack/react-query';

export const CheckInClubScreen = () => {
  const { theme } = useThemeContext();

  useEffect(() => {
    KeepAwake.activate();

    return () => {
      KeepAwake.deactivate();
    };
  }, []);

  const { data, error, isLoading } = useQuery({
    queryKey: ['happening'],
    queryFn: () => HappeningService.read(),
  });

  const styles = StyleSheet.create({
    Map: {
      flex: 1,
    },
    background: {
      backgroundColor: theme.colors.background,
    },
    backgroundPaper: {
      backgroundColor: theme.colors.paper,
    },
    textPrimary: {
      color: theme.colors.primary,
    },
  });

  return (
    <Center className="flex-1 w-full h-full pt-12" style={styles.background}>
      <Box className="w-full px-6 bg-transparent flex justify-start items-center">
        <Text className="font-bolder text-2xl text-center">Onde você está?</Text>
        <Text className="py-2 text-center">Escolha seu local de check-in.</Text>
      </Box>
      <Box className="pt-2 placeholder:rounded-2xl h-full w-full shadow-lg">
        {isLoading && (
          <Box className="h-full pb-32 justify-center items-center">
            <Progress.CircleSnail color={theme.colors.primary} size={70} thickness={3} spinDuration={1000} />
            <Text className="mt-6 w-48 text-center" style={styles.textPrimary}>
              Carregando clubes com provas em andamento
            </Text>
          </Box>
        )}
        {!isLoading && (
          <ScrollView className="flex-1 px-6">
            {error === null ? data?.list?.data?.map((happening, index) => <CheckinClubComponent key={index} happening={happening} />) : <Text>Erro</Text>}
          </ScrollView>
        )}
      </Box>
    </Center>
  );
};
