import { IUser } from '@/shared/types';

export interface IAuthContextData extends IUser {
  isAuthenticated: boolean | null;
  user: IUser | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  biometricLogin: () => Promise<void>;
  setBiometricCredentials: (username: string, password: string) => Promise<void>;
  removeBiometricCredentials: () => Promise<void>; // Nova função
  hasBiometricCredentials: () => Promise<boolean>; // Nova função
  validateCredentials: (username: string, password: string) => Promise<boolean>;
}

export interface IAuthProviderProps {
  children: React.ReactNode;
}

export interface IAuth {
  username?: string;
  password?: string;
}

export interface IAuthResponse {
  status: 'success' | 'error';
  message?: string;
  item?: IUser;
}
