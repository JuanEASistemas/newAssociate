import { StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Avatar, AvatarFallbackText, AvatarImage, Box, Card, Divider, Text } from '@/shared/components';
import { useThemeContext } from '@/shared/contexts';
import { IHappening } from '@/shared/types';
import { Environment } from '@/shared/config';
import { ButtonForm } from '@/shared/forms';
import { CheckinStore } from '@/shared/stores';

interface ICheckinClubProps {
  happening: IHappening;
}

export const CheckinClubComponent: React.FC<ICheckinClubProps> = ({ happening }) => {
  const { storeHappening } = CheckinStore();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const { theme } = useThemeContext();

  const handleStart = () => {
    storeHappening(happening);
    navigation.navigate('Check-in Map');
  };

  const styles = StyleSheet.create({
    paper: {
      backgroundColor: theme.colors.paper,
    },
    textPrimary: {
      color: theme.colors.textPrimary,
    },
    textSecondary: {
      color: theme.colors.textSecondary,
    },
  });

  return (
    <Card style={styles.paper} className="p-6 rounded-lg w-full mb-3">
      <Box className="flex-row">
        <Avatar className="mr-4">
          <AvatarFallbackText>{happening?.name_club}</AvatarFallbackText>
          <AvatarImage source={{ uri: `${Environment.AMBIENT === '1' ? Environment.URL_CDN : Environment.URL_CDN_SANDBOX}/logos/${happening?.logo_club}` }} />
        </Avatar>
        <Box className="w-full flex-1">
          <Text style={styles.textPrimary} className="mb-1 text-lg pr-2">
            {happening?.name_club}
          </Text>
          <Text style={styles.textSecondary} size="sm">
            {happening?.name_cidade}-{happening?.sigla_estado}
          </Text>
        </Box>
      </Box>
      <Divider orientation="horizontal" className="w-[40%] self-center bg-background-300 flex sm:hidden" />
      <Box className="my-5 flex-col sm:flex-row">
        <Text size="xs">{happening?.name_championship}</Text>
      </Box>
      <ButtonForm title="" Text="Estou Aqui" Color="primary" onPress={handleStart} />
    </Card>
  );
};
