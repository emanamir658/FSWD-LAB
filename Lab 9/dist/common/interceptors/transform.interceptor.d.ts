import { NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
export interface ResponseFormat<T> {
    success: boolean;
    statusCode: number;
    timestamp: string;
    requestId: string;
    data: T;
    flowTrace?: string[];
}
export declare class TransformInterceptor<T> implements NestInterceptor<T, ResponseFormat<T>> {
    private readonly logger;
    intercept(context: ExecutionContext, next: CallHandler): Observable<ResponseFormat<T>>;
}
