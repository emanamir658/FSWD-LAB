import { PipeTransform, ArgumentMetadata } from '@nestjs/common';
export declare class ParseIdPipe implements PipeTransform<string, number> {
    private readonly logger;
    transform(value: string, metadata: ArgumentMetadata): number;
}
