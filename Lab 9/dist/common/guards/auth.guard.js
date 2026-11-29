"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthGuard = void 0;
const common_1 = require("@nestjs/common");
let AuthGuard = class AuthGuard {
    constructor() {
        this.logger = new common_1.Logger('AuthGuard');
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        request.flowTrace = request.flowTrace || [];
        const authHeader = request.headers['authorization'];
        const stepInfo = `[2. GUARD] AuthGuard verifying authorization header: ${authHeader ? 'Bearer token present' : 'No token provided'}`;
        request.flowTrace.push(stepInfo);
        this.logger.log(stepInfo);
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new common_1.UnauthorizedException('Access Denied: Missing or invalid Bearer authentication token. Please login to continue.');
        }
        const token = authHeader.split(' ')[1];
        if (token.startsWith('user_') || token.startsWith('admin_') || token.length > 5) {
            const role = token.startsWith('admin_') ? 'admin' : 'customer';
            request.user = {
                id: 'usr_' + token.substring(0, 8),
                email: token.includes('@') ? token : 'customer@shopzone.com',
                role: role,
                name: role === 'admin' ? 'Store Admin' : 'ShopZone Customer',
            };
            const passInfo = `[2. GUARD] AuthGuard passed -> Authenticated as ${request.user.role} (${request.user.email})`;
            request.flowTrace.push(passInfo);
            this.logger.log(passInfo);
            return true;
        }
        throw new common_1.UnauthorizedException('Access Denied: Invalid or expired token.');
    }
};
exports.AuthGuard = AuthGuard;
exports.AuthGuard = AuthGuard = __decorate([
    (0, common_1.Injectable)()
], AuthGuard);
//# sourceMappingURL=auth.guard.js.map