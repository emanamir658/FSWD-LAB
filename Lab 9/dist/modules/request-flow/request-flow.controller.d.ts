import { Request } from 'express';
declare class SimulateDto {
    message: string;
}
export declare class RequestFlowController {
    private readonly logger;
    getRequestFlowStages(): {
        title: string;
        totalStages: number;
        stages: {
            order: number;
            name: string;
            description: string;
            file: string;
        }[];
    };
    simulateFullPipeline(dto: SimulateDto, req: Request): {
        status: string;
        receivedMessage: string;
        processedMessage: string;
        executedStages: string[];
    };
    triggerServiceError(req: Request): void;
}
export {};
