import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { IAuthService, AuthResult } from '../ports/inbound/IAuthService';
import { IUserRepository } from '../ports/outbound/IUserRepository';
import { AppException } from '../domain/exceptions/AppException';

const JWT_SECRET = process.env.JWT_SECRET || 'airbnb-clone-secret-key-2024';

export class AuthService implements IAuthService {
  constructor(private userRepo: IUserRepository) {}

  async register(email: string, password: string, name: string): Promise<AuthResult> {
    const existing = await this.userRepo.findByEmail(email);
    if (existing) throw new AppException(409, 'Email already registered');

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await this.userRepo.create({ email, passwordHash, name, imageUrl: '', isHost: false });

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    const { passwordHash: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }

  async login(email: string, password: string): Promise<AuthResult> {
    const user = await this.userRepo.findByEmail(email);
    if (!user) throw new AppException(401, 'Invalid email or password');

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new AppException(401, 'Invalid email or password');

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    const { passwordHash: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }

  async getMe(userId: string): Promise<Omit<import('../../domain/entities/User').User, 'passwordHash'>> {
    const user = await this.userRepo.findById(userId);
    if (!user) throw new AppException(404, 'User not found');
    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
