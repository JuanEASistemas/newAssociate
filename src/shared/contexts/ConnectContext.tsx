import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { Environment } from '@/shared/config';
import { ConnectService } from '@/shared/services';
import { IConnectContextData, IConnectProviderProps } from '@/shared/types';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery } from '@tanstack/react-query';

export const ConnectContext = createContext<IConnectContextData>({} as IConnectContextData);

// Tempo em milissegundos para 5 minutos (5 * 60 * 1000)
//const FIVE_MINUTES = 300000;
const STORAGE_KEY = Environment.CLIENT_ID;

export const ConnectProvider: React.FC<IConnectProviderProps> = ({ children }) => {

  const [connectToken, setConnectToken] = useState<string | null>(null);
  //const timeExpitarion = useMemo(() => ((connectToken === 'error') ? null : (!(connectToken) ? null : Date.now() )), [connectToken]);
  const isConnected = useMemo(() => ((connectToken === 'error') ? false : (!(connectToken) ? null : true )), [connectToken]);

  const { data, error } = useQuery({
    queryKey: ['connect'],
    queryFn: () => ConnectService.connect(Environment.PUBLIC_TOKEN, Environment.CLIENT_ID),
  });

  //useEffect(() => {
  //  if(timeExpitarion !== null){
//      const currentTime = Date.now();
//      const timeElapsed = currentTime - timeExpitarion;
//      if (timeElapsed > FIVE_MINUTES) {
//        refetch();
////      }
//    }
//  }, []);

  useEffect(() => {
    const setNewTokenConnect = async () => {
      if (data?.connectToken) {
        await AsyncStorage.setItem(STORAGE_KEY, data?.connectToken);
        setConnectToken(data.connectToken);
      }
    };
    setNewTokenConnect();
  }, [data]);

  useEffect(() => {
    if (error) {
      setConnectToken('error');
    }
  }, [error]);

  return (
    <ConnectContext.Provider value={{ isConnected, connectToken }}>
      {children}
    </ConnectContext.Provider>
  );
};

export const useConnectContext = () => useContext(ConnectContext);