import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

// Extend Express Request interface to carry custom request tracking data
declare global {
  namespace Express {
    interface Request {
      requestId?: string;
      startTime?: number;
      flowTrace?: string[];
      user?: any;
    }
  }
}

/**
 * 1. MIDDLEWARE: The first step in the NestJS Request Lifecycle.
 * Middlewares execute BEFORE any Guards, Interceptors, Pipes, or Handlers.
 * They have access to req, res, and the next() function in the request-response cycle.
 */
@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('RequestLoggerMiddleware');

  use(req: Request, res: Response, next: NextFunction): void {
    req.startTime = Date.now();
    req.flowTrace = req.flowTrace || [];
    
    // Generate simple ID if not present
    req.requestId = req.headers['x-request-id'] as string || `req_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    res.setHeader('x-request-id', req.requestId);

    const stepInfo = `[1. MIDDLEWARE] Incoming ${req.method} ${req.originalUrl} | RequestId: ${req.requestId}`;
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    // Track when response finishes
    res.on('finish', () => {
      const elapsed = Date.now() - (req.startTime || Date.now());
      this.logger.log(`[COMPLETED] ${req.method} ${req.originalUrl} - Status: ${res.statusCode} (${elapsed}ms)`);
    });

    next();
  }
}
