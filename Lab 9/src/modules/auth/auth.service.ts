import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'customer' | 'admin';
  createdAt: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger('AuthService');

  // Seed default admin and user
  private users: (User & { passwordHash: string })[] = [
    {
      id: 'usr_admin',
      fullName: 'Store Admin',
      email: 'admin@shopzone.com',
      passwordHash: 'admin123',
      role: 'admin',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'usr_customer',
      fullName: 'Test Customer',
      email: 'customer@shopzone.com',
      passwordHash: 'password123',
      role: 'customer',
      createdAt: new Date().toISOString(),
    },
  ];

  register(registerDto: RegisterDto) {
    this.logger.log(`[6. SERVICE] AuthService.register() processing for ${registerDto.email}`);
    
    const existing = this.users.find(
      (u) => u.email.toLowerCase() === registerDto.email.toLowerCase(),
    );
    if (existing) {
      throw new ConflictException(
        `User with email "${registerDto.email}" already exists. Please login instead.`,
      );
    }

    const newUser = {
      id: `usr_${Date.now()}`,
      fullName: registerDto.fullName,
      email: registerDto.email,
      passwordHash: registerDto.password,
      role: 'customer' as const,
      createdAt: new Date().toISOString(),
    };

    this.users.push(newUser);

    const token = `user_${newUser.id}_${Date.now()}`;
    return {
      message: 'Account successfully created!',
      token: token,
      user: {
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role,
      },
    };
  }

  login(loginDto: LoginDto) {
    this.logger.log(`[6. SERVICE] AuthService.login() authenticating ${loginDto.email}`);

    const user = this.users.find(
      (u) => u.email.toLowerCase() === loginDto.email.toLowerCase(),
    );

    if (!user || user.passwordHash !== loginDto.password) {
      throw new UnauthorizedException('Invalid email or password credentials provided.');
    }

    const tokenPrefix = user.role === 'admin' ? 'admin' : 'user';
    const token = `${tokenPrefix}_${user.id}_${Date.now()}`;

    return {
      message: 'Login successful!',
      token: token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    };
  }

  getProfile(user: any) {
    this.logger.log(`[6. SERVICE] AuthService.getProfile() retrieving profile for ${user?.email}`);
    return {
      id: user?.id,
      email: user?.email,
      role: user?.role,
      fullName: user?.name,
      verified: true,
    };
  }
}
