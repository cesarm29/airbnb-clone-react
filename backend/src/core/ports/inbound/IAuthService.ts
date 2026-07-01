import { User } from '../../domain/entities/User';

export interface AuthResult {
  user: Omit<User, 'passwordHash'>;
  token: string;
}

export interface IAuthService {
  register(email: string, password: string, name: string): Promise<AuthResult>;
  login(email: string, password: string): Promise<AuthResult>;
  getMe(userId: string): Promise<Omit<User, 'passwordHash'>>;
}
