import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { Public } from './decorators/public/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @Public()
  register(@Body() user: CreateUserDto){
    return this.authService.register(user);
  }

  @Post('login')
  @Public()
  login(@Body() user: LoginUserDto){
    return this.authService.login(user);
  }
}
