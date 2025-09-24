import { Injectable, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersService, User } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // === REGISTER USER ===
  async register(
    email: string,
    password: string,
    role: 'user' | 'admin' = 'user',
  ): Promise<Omit<User, 'password'>> {
    const existing = await this.usersService.findByEmail(email);
    if (existing) {
      throw new BadRequestException('Email already registered');
    }

    // 🔒 Hash password
    const hashed = await bcrypt.hash(password, 10);
    const user = await this.usersService.createUser(email, hashed, role);

    // Jangan return password
    const { password: _, ...result } = user;
    return result;
  }

  // === VALIDASI LOGIN ===
  async validateUser(
    email: string,
    pass: string,
  ): Promise<Omit<User, 'password'> | null> {
    const user = await this.usersService.findByEmail(email);
    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  // === LOGIN ===
  login(user: Omit<User, 'password'>) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
