import api from './client';
import { AuthResult, User } from '../types';

export const register = (email: string, password: string, name: string) =>
  api.post<AuthResult>('/auth/register', { email, password, name });

export const login = (email: string, password: string) =>
  api.post<AuthResult>('/auth/login', { email, password });

export const getMe = () => api.get<User>('/auth/me');
