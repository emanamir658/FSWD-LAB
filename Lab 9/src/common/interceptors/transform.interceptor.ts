import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request, Response } from 'express';

export interface ResponseFormat<T> {
  success: boolean;
  statusCode: number;
  timestamp: string;
  requestId: string;
  data: T;
  flowTrace?: string[];
}

/**
 * 7. INTERCEPTOR (Post-Controller Response Transformation):
 * Standardizes the payload structure and injects diagnostic lifecycle flow metadata.
 */
@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, ResponseFormat<T>> {
  private readonly logger = new Logger('TransformInterceptor');

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ResponseFormat<T>> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    return next.handle().pipe(
      map((data) => {
        const postInfo = `[7. INTERCEPTOR (Post)] TransformInterceptor wrapping response data into standardized structure`;
        request.flowTrace = request.flowTrace || [];
        request.flowTrace.push(postInfo);
        this.logger.log(postInfo);

        return {
          success: true,
          statusCode: response.statusCode || 200,
          timestamp: new Date().toISOString(),
          requestId: request.requestId || 'unknown',
          data: data,
          flowTrace: request.flowTrace,
        };
      }),
    );
  }
}
