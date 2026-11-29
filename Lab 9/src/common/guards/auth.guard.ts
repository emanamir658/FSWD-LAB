import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { Request } from 'express';

/**
 * 2. GUARD (Authentication): Second stage in the NestJS Request Lifecycle.
 * Guards determine whether a request meets authorization criteria (tokens, permissions).
 * Throws 401 Unauthorized if authorization fails.
 */
@Injectable()
export class AuthGuard implements CanActivate {
  private readonly logger = new Logger('AuthGuard');

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    request.flowTrace = request.flowTrace || [];

    const authHeader = request.headers['authorization'];

    const stepInfo = `[2. GUARD] AuthGuard verifying authorization header: ${authHeader ? 'Bearer token present' : 'No token provided'}`;
    request.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Access Denied: Missing or invalid Bearer authentication token. Please login to continue.',
      );
    }

    const token = authHeader.split(' ')[1];
    
    // Simple decoded user simulation for the lab
    // Accepts any valid formatted token or defaults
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

    throw new UnauthorizedException('Access Denied: Invalid or expired token.');
  }
}
