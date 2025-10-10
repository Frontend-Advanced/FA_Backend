import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, LoginSchema, RegisterDto, RegisterSchema } from './dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: LoginDto) {
    const parsed = LoginSchema.safeParse(body);

    if (!parsed.success) {
      throw new BadRequestException(parsed.error);
    }
    
    return this.authService.login(parsed.data.email, parsed.data.password);
  }

  @Post('register')
  async register(@Body() body: RegisterDto) {
    const parsed = RegisterSchema.safeParse(body);

    if (!parsed.success) {
      throw new BadRequestException(parsed.error);
    }

    return this.authService.register(
      parsed.data.email,
      parsed.data.password,
      parsed.data.name,
      parsed.data.role
    );
  }
}
