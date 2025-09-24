import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'MY_SECRET_KEY', // 🔑 harus sama dengan yang di auth.module.ts
    });
  }

  async validate(payload: any) {
    // 🟢 Pastikan return object ini
    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role, // <-- wajib, biar RolesGuard bisa cek
    };
  }
}
