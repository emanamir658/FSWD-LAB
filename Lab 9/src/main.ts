import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // Enable Cross-Origin Resource Sharing
  app.enableCors();

  // 4. GLOBAL VALIDATION PIPE: Automatically validates all incoming DTOs against validation rules
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
    }),
  );

  const port = process.env.PORT || 3000;
  await app.listen(port);

  logger.log(`================================================================`);
  logger.log(`  ShopZone E-Commerce & NestJS Request Flow Architecture`);
  logger.log(`  Application running at: http://localhost:${port}`);
  logger.log(`  API Products:           http://localhost:${port}/api/products`);
  logger.log(`  API Reviews:            http://localhost:${port}/api/reviews`);
  logger.log(`  API Request Flow Info:  http://localhost:${port}/api/request-flow/stages`);
  logger.log(`================================================================`);
}
bootstrap();
