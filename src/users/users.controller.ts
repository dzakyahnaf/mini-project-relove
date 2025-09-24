import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // setiap user bisa lihat profilnya sendiri
  @Get('me')
  @UseGuards(JwtAuthGuard) // lebih clean daripada AuthGuard('jwt')
  getProfile(@Req() req: any) {
    return req.user;
  }

  // hanya admin bisa lihat semua user
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  findAll() {
    return this.usersService.findAll();
  }
}
