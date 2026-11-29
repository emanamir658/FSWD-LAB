import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Request } from 'express';

/**
 * 2. GUARD (Role-Based Authorization):
 * Evaluates whether authenticated user possesses the required role metadata.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  private readonly logger = new Logger('RolesGuard');

  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true; // No roles required for this route
    }

    const request = context.switchToHttp().getRequest<Request>();
    request.flowTrace = request.flowTrace || [];

    const user = request.user;
    const stepInfo = `[2. GUARD] RolesGuard checking required roles [${requiredRoles.join(', ')}] for user role [${user?.role || 'anonymous'}]`;
    request.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    if (!user || !requiredRoles.includes(user.role)) {
      throw new ForbiddenException(
        `Forbidden Resource: Requires one of [${requiredRoles.join(', ')}] role privileges.`,
      );
    }

    return true;
  }
}
