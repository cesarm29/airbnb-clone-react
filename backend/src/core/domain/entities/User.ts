export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  imageUrl: string;
  isHost: boolean;
  createdAt: string;
}

export type CreateUserInput = Omit<User, 'id' | 'createdAt' | 'isHost'> & { isHost?: boolean };
