import { Injectable } from '@nestjs/common';

@Injectable()
export class SignupService {
  signup = (user: any) => {
    
    return { message: 'success' };
  };
}
