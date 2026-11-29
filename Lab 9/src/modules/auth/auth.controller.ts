import {
  Controller,
  Post,
  Get,
  Body,
  UsePipes,
  ValidationPipe,
  UseGuards,
  Logger,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from '../../common/guards/auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Request } from 'express';

/**
 * 5. CONTROLLER: Auth Controller.
 * Handles user authentication, registration, and user profiles.
 */
@Controller('api/auth')
export class AuthController {
  private readonly logger = new Logger('AuthController');

  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  register(@Body() registerDto: RegisterDto, @Req() req: Request) {
    const stepInfo = `[5. CONTROLLER] AuthController.register() invoked for ${registerDto.email}`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.authService.register(registerDto);
  }

  @Post('login')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  login(@Body() loginDto: LoginDto, @Req() req: Request) {
    const stepInfo = `[5. CONTROLLER] AuthController.login() invoked for ${loginDto.email}`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.authService.login(loginDto);
  }

  @Get('profile')
  @UseGuards(AuthGuard)
  getProfile(@CurrentUser() user: any, @Req() req: Request) {
    const stepInfo = `[5. CONTROLLER] AuthController.getProfile() accessed by authorized user ID: ${user?.id}`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.authService.getProfile(user);
  }
}
