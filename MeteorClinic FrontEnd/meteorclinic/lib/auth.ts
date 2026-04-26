import Cookies from 'js-cookie';
import { User } from './types';

export const setAuth = (token: string, user: User) => {
  Cookies.set('token', token, { expires: 1 });
  Cookies.set('user', JSON.stringify(user), { expires: 1 });
};

export const getToken = () => Cookies.get('token');

export const getUser = (): User | null => {
  const user = Cookies.get('user');
  return user ? JSON.parse(user) : null;
};

export const removeAuth = () => {
  Cookies.remove('token');
  Cookies.remove('user');
};

export const isAuthenticated = () => !!getToken();