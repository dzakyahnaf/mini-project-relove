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
    password: string,
    role: 'user' | 'admin' = 'user',
  ): Promise<User> {
    const hashed = await bcrypt.hash(password, 10);
    const user: User = {
      id: this.users.length + 1,
      email,
      password: hashed,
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
