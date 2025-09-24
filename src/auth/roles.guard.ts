import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 🔑 Ambil metadata role dari handler dan class
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // 🟢 Debugging log
    console.log('👉 Required roles:', requiredRoles);
    console.log('👉 User from request:', user);

    if (!requiredRoles) {
      return true; // kalau route tidak butuh role, lanjut
    }

    if (!user) {
      throw new ForbiddenException('No user found in request');
    }

    // cek apakah role user ada di requiredRoles
    const hasRole = requiredRoles.some((role) => role === user.role);

    if (!hasRole) {
      console.log(
        `❌ Role mismatch: user.role="${user.role}" not in requiredRoles=${requiredRoles.join(', ')}`,
      );
      throw new ForbiddenException(`User role "${user.role}" not allowed`);
    }

    console.log('✅ Access granted!');
    return true;
  }
}
