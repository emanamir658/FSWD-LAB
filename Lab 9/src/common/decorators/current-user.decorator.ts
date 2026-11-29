import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Custom Param Decorator: Extracts the authenticated user object from the request.
 */
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
