"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestLoggerMiddleware = void 0;
const common_1 = require("@nestjs/common");
let RequestLoggerMiddleware = class RequestLoggerMiddleware {
    constructor() {
        this.logger = new common_1.Logger('RequestLoggerMiddleware');
    }
    use(req, res, next) {
        req.startTime = Date.now();
        req.flowTrace = req.flowTrace || [];
        req.requestId = req.headers['x-request-id'] || `req_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        res.setHeader('x-request-id', req.requestId);
        const stepInfo = `[1. MIDDLEWARE] Incoming ${req.method} ${req.originalUrl} | RequestId: ${req.requestId}`;
        req.flowTrace.push(stepInfo);
        this.logger.log(stepInfo);
        res.on('finish', () => {
            const elapsed = Date.now() - (req.startTime || Date.now());
            this.logger.log(`[COMPLETED] ${req.method} ${req.originalUrl} - Status: ${res.statusCode} (${elapsed}ms)`);
        });
        next();
    }
};
exports.RequestLoggerMiddleware = RequestLoggerMiddleware;
exports.RequestLoggerMiddleware = RequestLoggerMiddleware = __decorate([
    (0, common_1.Injectable)()
], RequestLoggerMiddleware);
//# sourceMappingURL=request-logger.middleware.js.map