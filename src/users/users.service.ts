import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

export type User = {
  id: number;
  email: string;
  password: string; // hashed password
  role: 'user' | 'admin';
};

@Injectable()
export class UsersService {
  private users: User[] = [];

  async createUser(
    email: string,
    password: string, // sudah hashed
    role: 'user' | 'admin' = 'user',
  ): Promise<User> {
    const user: User = {
      id: this.users.length + 1,
      email,
      password, // jangan hash lagi
      role,
    };
    this.users.push(user);
    return user;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email);
  }

  findAll(): User[] {
    return this.users;
  }
}
