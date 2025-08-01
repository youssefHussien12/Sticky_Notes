import { Module } from '@nestjs/common';
import { SignupService } from './signup/signup.service';
import { SignupController } from './signup/signup.controller';
import { SigninService } from './signin/signin.service';
import { SigninController } from './signin/signin.controller';

@Module({
  providers: [SignupService, SigninService],
  controllers: [SignupController, SigninController]
})
export class AuthModule {}
