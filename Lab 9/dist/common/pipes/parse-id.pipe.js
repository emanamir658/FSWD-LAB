"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParseIdPipe = void 0;
const common_1 = require("@nestjs/common");
let ParseIdPipe = class ParseIdPipe {
    constructor() {
        this.logger = new common_1.Logger('ParseIdPipe');
    }
    transform(value, metadata) {
        const val = parseInt(value, 10);
        const stepInfo = `[4. PIPE] ParseIdPipe validating and parsing param "${metadata.data}": "${value}" -> ${val}`;
        this.logger.log(stepInfo);
        if (isNaN(val) || val <= 0) {
            throw new common_1.BadRequestException(`Validation Failed: Parameter "${metadata.data}" must be a positive integer ID. Received: "${value}"`);
        }
        return val;
    }
};
exports.ParseIdPipe = ParseIdPipe;
exports.ParseIdPipe = ParseIdPipe = __decorate([
    (0, common_1.Injectable)()
], ParseIdPipe);
//# sourceMappingURL=parse-id.pipe.js.map