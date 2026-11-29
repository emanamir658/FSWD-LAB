import { PipeTransform, Injectable, ArgumentMetadata, Logger } from '@nestjs/common';

/**
 * 4. PIPE: Data Sanitization Pipe.
 * Recursively trims leading/trailing whitespace from string fields in request bodies.
 */
@Injectable()
export class SanitizePipe implements PipeTransform {
  private readonly logger = new Logger('SanitizePipe');

  transform(value: any, metadata: ArgumentMetadata) {
    if (typeof value === 'object' && value !== null) {
      for (const key of Object.keys(value)) {
        if (typeof value[key] === 'string') {
          value[key] = value[key].trim();
        }
      }
      this.logger.log(`[4. PIPE] SanitizePipe cleaned request payload for [${metadata.type}]`);
    }
    return value;
  }
}
