import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request } from 'express';

/**
 * 3 & 7. INTERCEPTORS: Wrap the execution of the route handler.
 * - PRE-CONTROLLER: Executed before pipes and controller handler.
 * - POST-CONTROLLER: Executed after service returns data, before client response.
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('LoggingInterceptor');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    request.flowTrace = request.flowTrace || [];

    const preInfo = `[3. INTERCEPTOR (Pre)] LoggingInterceptor capturing request start for ${context.getClass().name}.${context.getHandler().name}()`;
    request.flowTrace.push(preInfo);
    this.logger.log(preInfo);

    const startTime = Date.now();

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startTime;
        const postInfo = `[7. INTERCEPTOR (Post)] LoggingInterceptor post-handling complete in ${duration}ms`;
        request.flowTrace.push(postInfo);
        this.logger.log(postInfo);
      }),
    );
  }
}
