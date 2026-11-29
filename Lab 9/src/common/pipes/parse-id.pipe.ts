import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
  Logger,
} from '@nestjs/common';

/**
 * 4. PIPE: Fourth stage in NestJS Request Lifecycle.
 * Transforms and validates input parameters before they reach the Controller action.
 */
@Injectable()
export class ParseIdPipe implements PipeTransform<string, number> {
  private readonly logger = new Logger('ParseIdPipe');

  transform(value: string, metadata: ArgumentMetadata): number {
    const val = parseInt(value, 10);
    const stepInfo = `[4. PIPE] ParseIdPipe validating and parsing param "${metadata.data}": "${value}" -> ${val}`;
    this.logger.log(stepInfo);

    if (isNaN(val) || val <= 0) {
      throw new BadRequestException(
        `Validation Failed: Parameter "${metadata.data}" must be a positive integer ID. Received: "${value}"`,
      );
    }

    return val;
  }
}
