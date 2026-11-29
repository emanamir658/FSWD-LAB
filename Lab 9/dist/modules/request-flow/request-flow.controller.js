"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestFlowController = void 0;
const common_1 = require("@nestjs/common");
const auth_guard_1 = require("../../common/guards/auth.guard");
const class_validator_1 = require("class-validator");
class SimulateDto {
}
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Payload message is required for simulation' }),
    (0, class_validator_1.IsString)({ message: 'Payload message must be a string' }),
    (0, class_validator_1.MinLength)(5, { message: 'Payload message must be at least 5 characters' }),
    __metadata("design:type", String)
], SimulateDto.prototype, "message", void 0);
let RequestFlowController = class RequestFlowController {
    constructor() {
        this.logger = new common_1.Logger('RequestFlowController');
    }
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
    simulateFullPipeline(dto, req) {
        const stepInfo = `[5. CONTROLLER] RequestFlowController received valid body: "${dto.message}"`;
        req.flowTrace = req.flowTrace || [];
        req.flowTrace.push(stepInfo);
        this.logger.log(stepInfo);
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
    triggerServiceError(req) {
        const stepInfo = `[5. CONTROLLER] RequestFlowController about to invoke faulty service method`;
        req.flowTrace = req.flowTrace || [];
        req.flowTrace.push(stepInfo);
        this.logger.warn('[6. SERVICE] Faulty service logic throwing InternalServerErrorException');
        throw new common_1.InternalServerErrorException('Simulated error in Service layer to demonstrate Exception Filter interception!');
    }
};
exports.RequestFlowController = RequestFlowController;
__decorate([
    (0, common_1.Get)('stages'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RequestFlowController.prototype, "getRequestFlowStages", null);
__decorate([
    (0, common_1.Post)('simulate-pipeline'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ whitelist: true })),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SimulateDto, Object]),
    __metadata("design:returntype", void 0)
], RequestFlowController.prototype, "simulateFullPipeline", null);
__decorate([
    (0, common_1.Get)('simulate-service-error'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], RequestFlowController.prototype, "triggerServiceError", null);
exports.RequestFlowController = RequestFlowController = __decorate([
    (0, common_1.Controller)('api/request-flow')
], RequestFlowController);
//# sourceMappingURL=request-flow.controller.js.map