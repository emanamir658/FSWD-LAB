"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
async function bootstrap() {
    const logger = new common_1.Logger('Bootstrap');
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors();
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: false,
        transform: true,
    }));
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
//# sourceMappingURL=main.js.map