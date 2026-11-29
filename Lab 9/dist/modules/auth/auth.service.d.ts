import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export interface User {
    id: string;
    fullName: string;
    email: string;
    role: 'customer' | 'admin';
    createdAt: string;
}
export declare class AuthService {
    private readonly logger;
    private users;
    register(registerDto: RegisterDto): {
        message: string;
        token: string;
        user: {
            id: string;
            fullName: string;
            email: string;
            role: "customer";
        };
    };
    login(loginDto: LoginDto): {
        message: string;
        token: string;
        user: {
            id: string;
            fullName: string;
            email: string;
            role: "admin" | "customer";
        };
    };
    getProfile(user: any): {
        id: any;
        email: any;
        role: any;
        fullName: any;
        verified: boolean;
    };
}
