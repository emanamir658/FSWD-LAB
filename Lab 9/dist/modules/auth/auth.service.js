"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
let AuthService = class AuthService {
    constructor() {
        this.logger = new common_1.Logger('AuthService');
        this.users = [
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
    }
    register(registerDto) {
        this.logger.log(`[6. SERVICE] AuthService.register() processing for ${registerDto.email}`);
        const existing = this.users.find((u) => u.email.toLowerCase() === registerDto.email.toLowerCase());
        if (existing) {
            throw new common_1.ConflictException(`User with email "${registerDto.email}" already exists. Please login instead.`);
        }
        const newUser = {
            id: `usr_${Date.now()}`,
            fullName: registerDto.fullName,
            email: registerDto.email,
            passwordHash: registerDto.password,
            role: 'customer',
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
    login(loginDto) {
        this.logger.log(`[6. SERVICE] AuthService.login() authenticating ${loginDto.email}`);
        const user = this.users.find((u) => u.email.toLowerCase() === loginDto.email.toLowerCase());
        if (!user || user.passwordHash !== loginDto.password) {
            throw new common_1.UnauthorizedException('Invalid email or password credentials provided.');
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
    getProfile(user) {
        this.logger.log(`[6. SERVICE] AuthService.getProfile() retrieving profile for ${user?.email}`);
        return {
            id: user?.id,
            email: user?.email,
            role: user?.role,
            fullName: user?.name,
            verified: true,
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)()
], AuthService);
//# sourceMappingURL=auth.service.js.map