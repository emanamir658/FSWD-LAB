import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  UsePipes,
  ValidationPipe,
  Req,
  Logger,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { AuthGuard } from '../../common/guards/auth.guard';
import { Request } from 'express';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

class SimulateDto {
  @IsNotEmpty({ message: 'Payload message is required for simulation' })
  @IsString({ message: 'Payload message must be a string' })
  @MinLength(5, { message: 'Payload message must be at least 5 characters' })
  message: string;
}

@Controller('api/request-flow')
export class RequestFlowController {
  private readonly logger = new Logger('RequestFlowController');

  @Get('stages')
  getRequestFlowStages() {
    return {
      title: 'Complete NestJS Request Lifecycle Architecture',
      totalStages: 8,
      stages: [
        {
          order: 1,
          name: 'Middleware',
          description: 'Executes first. Has direct access to req, res, and next(). Used for logging, CORS, cookies, tracking IDs.',
          file: 'src/common/middleware/request-logger.middleware.ts',
        },
        {
          order: 2,
          name: 'Guards',
          description: 'Evaluates authorization (AuthGuard, RolesGuard). Returns boolean or throws 401/403 before handler executes.',
          file: 'src/common/guards/auth.guard.ts, roles.guard.ts',
        },
        {
          order: 3,
          name: 'Interceptors (Pre-Controller)',
          description: 'Binds extra logic before execution (timing starts, caching, request modification).',
          file: 'src/common/interceptors/logging.interceptor.ts',
        },
        {
          order: 4,
          name: 'Pipes',
          description: 'Validates DTO schema & transforms input types before reaching Controller handler.',
          file: 'src/common/pipes/parse-id.pipe.ts, ValidationPipe',
        },
        {
          order: 5,
          name: 'Controller',
          description: 'Route handler receiving parsed input and delegating business task to Service.',
          file: 'src/modules/products/products.controller.ts',
        },
        {
          order: 6,
          name: 'Service',
          description: 'Core business logic, calculations, database or external API interactions.',
          file: 'src/modules/products/products.service.ts',
        },
        {
          order: 7,
          name: 'Interceptors (Post-Controller)',
          description: 'Intercepts response stream with RxJS tap/map to calculate duration and transform payload.',
          file: 'src/common/interceptors/transform.interceptor.ts',
        },
        {
          order: 8,
          name: 'Exception Filters',
          description: 'Catches any unhandled exceptions thrown at any stage and formats standard error response.',
          file: 'src/common/filters/http-exception.filter.ts',
        },
      ],
    };
  }

  @Post('simulate-pipeline')
  @UseGuards(AuthGuard)
  @UsePipes(new ValidationPipe({ whitelist: true }))
  simulateFullPipeline(@Body() dto: SimulateDto, @Req() req: Request) {
    const stepInfo = `[5. CONTROLLER] RequestFlowController received valid body: "${dto.message}"`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    // Business logic in service layer simulation
    const serviceInfo = `[6. SERVICE] Simulated Business Logic processed: uppercase message -> "${dto.message.toUpperCase()}"`;
    req.flowTrace.push(serviceInfo);
    this.logger.log(serviceInfo);

    return {
      status: 'Pipeline executed successfully!',
      receivedMessage: dto.message,
      processedMessage: dto.message.toUpperCase(),
      executedStages: [
        '1. Middleware (RequestLoggerMiddleware)',
        '2. Guard (AuthGuard)',
        '3. Interceptor Pre (LoggingInterceptor)',
        '4. Pipe (ValidationPipe)',
        '5. Controller (RequestFlowController.simulateFullPipeline)',
        '6. Service (Simulated Service Logic)',
        '7. Interceptor Post (TransformInterceptor)',
      ],
    };
  }

  @Get('simulate-service-error')
  triggerServiceError(@Req() req: Request) {
    const stepInfo = `[5. CONTROLLER] RequestFlowController about to invoke faulty service method`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);

    this.logger.warn('[6. SERVICE] Faulty service logic throwing InternalServerErrorException');
    throw new InternalServerErrorException(
      'Simulated error in Service layer to demonstrate Exception Filter interception!',
    );
  }
}
