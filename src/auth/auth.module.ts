import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { JwtGuardModule } from './jwt-guard.module';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
  imports: [UsersModule, JwtGuardModule],
})
export class AuthModule {}
