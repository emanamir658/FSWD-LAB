import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Request } from 'express';
export declare class AuthController {
    private readonly authService;
    private readonly logger;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto, req: Request): {
        message: string;
        token: string;
        user: {
            id: string;
            fullName: string;
            email: string;
            role: "customer";
        };
    };
    login(loginDto: LoginDto, req: Request): {
        message: string;
        token: string;
        user: {
            id: string;
            fullName: string;
            email: string;
            role: "admin" | "customer";
        };
    };
    getProfile(user: any, req: Request): {
        id: any;
        email: any;
        role: any;
        fullName: any;
        verified: boolean;
    };
}
