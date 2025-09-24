import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: 'MY_SECRET_KEY',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [
    AuthService,
    JwtStrategy,
    // RolesGuard sudah digunakan secara lokal di controller yang butuh
    // tidak perlu global karena bisa conflict dengan JwtAuthGuard
  ],
  controllers: [AuthController],
  exports: [AuthService, JwtStrategy], // export untuk digunakan di module lain
})
export class AuthModule {}
