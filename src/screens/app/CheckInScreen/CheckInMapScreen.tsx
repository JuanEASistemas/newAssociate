import { useEffect, useState } from 'react';
import { StyleSheet, PermissionsAndroid, Platform } from 'react-native';
import KeepAwake from 'react-native-keep-awake';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MapView, { Circle, Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import * as Progress from 'react-native-progress';
import { Center, Box, Text, Icon, Avatar } from '@/shared/components';
import { ButtonForm } from '@/shared/forms';
import { useThemeContext } from '@/shared/contexts';
import { CheckinStore } from '@/shared/stores';
import { MapPinX, MapPinCheck } from 'lucide-react-native';

interface ICoordinate {
  latitude: number;
  longitude: number;
  radius?: number;
}

const haversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371000; // Raio da Terra em metros
  const φ1 = (lat1 * Math.PI) / 180; // Converter de graus para radianos
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const distance = R * c; // Distância em metros
  return distance;
};

export const CheckInMapScreen = () => {
  const { theme, themeName } = useThemeContext();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const { happening } = CheckinStore();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isWithinRadius, setIsWithinRadius] = useState(false);
  const [clubCoordinate, setClubCoordinate] = useState<ICoordinate | null>(null);
  const [myCoordinate, setMyCoordinate] = useState<ICoordinate | null>(null);

  useEffect(() => {
    // 2. Ativa o bloqueio de tela quando o componente é montado
    KeepAwake.activate();
    //Orientation.lockToPortrait();
    return () => {
      KeepAwake.deactivate();
      //Orientation.unlockAllOrientations();
    };
  }, []);

  useEffect(() => {
    const getPermissions = async (): Promise<boolean> => {
      if (Platform.OS === 'android') {
        PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION)
          .then(() => {
            return true;
          })
          .catch(() => {
            return false;
          });
      } else if (Platform.OS === 'ios') {
        return true;
      }
      return false;
    };
    const getGeolocationPosition = async () => {
      Geolocation.getCurrentPosition(info => {
        setMyCoordinate(existingValues => ({
          ...existingValues,
          latitude: info.coords.latitude,
          longitude: info.coords.longitude,
        }));
      });
    };
    getPermissions().then(() => {
      getGeolocationPosition();
      setClubCoordinate(existingValues => ({
        ...existingValues,
        latitude: Number(happening?.latitude_club) || 0,
        longitude: Number(happening?.longitude_club) || 0,
        radius: Number(happening?.radius_club) || 0,
      }));
      setIsLoading(false);
    });
  }, [happening]);

  useEffect(() => {
    const distance = haversineDistance(
      clubCoordinate?.latitude || 0,
      clubCoordinate?.longitude || 0,
      myCoordinate?.latitude || 0,
      myCoordinate?.longitude || 0,
    );

    if (distance <= (clubCoordinate?.radius || 0)) {
      setIsWithinRadius(true); // Usuário dentro do raio
    } else {
      setIsWithinRadius(false); // Usuário fora do raio
    }
  }, [myCoordinate, clubCoordinate]);

  const styles = StyleSheet.create({
    Map: {
      flex: 1,
    },
    background: {
      backgroundColor: theme.colors.background,
    },
    informationText: {
      color: theme.colors.primary,
    },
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
    <Center className="flex-1 w-full h-full">
      <Box className="pt-1 placeholder:rounded-2xl h-full w-full shadow-lg">
        {isLoading && (
          <Box className="h-full justify-center items-center">
            <Progress.CircleSnail color={theme.colors.primary} size={70} thickness={3} spinDuration={1000} />
          </Box>
        )}
        {!isLoading && (
          <MapView
            key={`MapKey-${themeName}`}
            style={styles.Map}
            initialRegion={{
              latitude: clubCoordinate?.latitude || 0,
              longitude: clubCoordinate?.longitude || 0,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            userInterfaceStyle={theme.name}
          >
            <Circle
              center={{ latitude: clubCoordinate?.latitude || 0, longitude: clubCoordinate?.longitude || 0 }}
              radius={clubCoordinate?.radius || 200}
              fillColor="rgba(255, 169, 24, 0.2)"
            />
            <Marker coordinate={{ latitude: myCoordinate?.latitude || 0, longitude: myCoordinate?.longitude || 0 }} />
          </MapView>
        )}
      </Box>
      <Box className="absolute w-full p-6  top-0 bg-transparent justify-center items-center" style={styles.background}>
        {isWithinRadius ? (
          <Box className="flex-row">
            <Avatar className="mr-4" style={{ backgroundColor: theme.colors.success }}>
              <Icon as={MapPinCheck} size="xl" />
            </Avatar>
            <Box className="w-full flex-1">
              <Text className="mb-1 text-lg pr-2">Você está dentro da área desejada!</Text>
              <Text style={styles.textSecondary} size="sm">
                Vá para o próxiumo passo.
              </Text>
            </Box>
          </Box>
        ) : (
          <Box className="flex-row">
            <Avatar className="mr-4" style={{ backgroundColor: theme.colors.error }}>
              <Icon as={MapPinX} size="xl" color="#FEFEFE" />
            </Avatar>
            <Box className="w-full flex-1">
              <Text className="mb-1 text-lg pr-2">Você não está dentro do raio esperado!</Text>
              <Text style={styles.textSecondary} size="sm">
                Revise se você escolheu o clube correto.
              </Text>
            </Box>
          </Box>
        )}
      </Box>
      <Box className="absolute w-full py-6 px-4 bottom-0 bg-transparent flex-row justify-between items-center" style={styles.background}>
        <ButtonForm title="" Text="Voltar" Color="default" onPress={() => navigation.navigate('Check-in Club')} />
        <ButtonForm title="" Text="Confirmar Localização" Color="primary" disabled={!isWithinRadius} onPress={() => navigation.navigate('Check-in Facial')} />
      </Box>
    </Center>
  );
};
