import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

/**
 * 8. EXCEPTION FILTER: Handles errors throughout the entire Request Lifecycle.
 * Catches any unhandled exceptions, logs the error trace, and formats a clean response.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('HttpExceptionFilter');

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse =
      exception instanceof HttpException
        ? exception.getResponse()
        : { message: (exception as Error)?.message || 'Internal server error' };

    const errorMessage =
      typeof exceptionResponse === 'object' && exceptionResponse !== null
        ? (exceptionResponse as any).message || exceptionResponse
        : exceptionResponse;

    request.flowTrace = request.flowTrace || [];
    const filterInfo = `[8. EXCEPTION FILTER] Caught exception at ${request.method} ${request.url} -> Status: ${status} | Error: ${JSON.stringify(errorMessage)}`;
    request.flowTrace.push(filterInfo);
    this.logger.error(filterInfo);

    response.status(status).json({
      success: false,
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      requestId: request.requestId || 'unknown',
      error:
        typeof exceptionResponse === 'object' && (exceptionResponse as any).error
          ? (exceptionResponse as any).error
          : exception instanceof HttpException
            ? exception.name
            : 'InternalServerError',
      message: errorMessage,
      flowTrace: request.flowTrace,
    });
  }
}
