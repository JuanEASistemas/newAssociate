import { Api } from '@/shared/services/axios-config';
import { IConnect } from '@/shared/types';

const connect = async (public_token: string, client_id: string): Promise<IConnect> => {
  const { data } = await Api.post('/connect', {
    public_token: public_token,
    client_id: client_id,
  });
  return data;
};

export const ConnectService = {
  connect,
};
