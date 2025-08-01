import { Body, Controller, Post } from '@nestjs/common';
import { SignupService } from './signup.service';
import { SignupDto } from '../dto/auth.dto';

@Controller('signup')
export class SignupController {
    constructor(private readonly _SignupService: SignupService) {}

    @Post()
    signup(@Body() body:SignupDto){
        return this._SignupService.signup(body)
    }
}
