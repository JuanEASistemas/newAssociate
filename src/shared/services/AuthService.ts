import { Api } from '@/shared/services/axios-config';
import { IAuth, IAuthResponse } from '@/shared/types';

const auth = async (auth?: IAuth): Promise<IAuthResponse> => {
  const { data } = await Api.post('/auth', {
    username: auth?.username,
    password: auth?.password,
  });

  return data;
};

const update = async (id: string, password: string): Promise<IAuth | Error> => {
  try {
    const { data } = await Api.put(`/auth/${id}`, {
      password: password,
    });

    if (data) {
      return data;
    }

    return new Error('Erro ao atualizar senha.');
  } catch (error) {
    return new Error((error as { message: string }).message || 'Erro ao atualizar senha.');
  }
};

export const AuthService = {
  auth,
  update,
};
