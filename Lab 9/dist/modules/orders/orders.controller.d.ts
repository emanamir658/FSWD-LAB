import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { Request } from 'express';
export declare class OrdersController {
    private readonly ordersService;
    private readonly logger;
    constructor(ordersService: OrdersService);
    createOrder(createOrderDto: CreateOrderDto, req: Request): import("./orders.service").Order;
    getSecureOrderHistory(user: any, req: Request): import("./orders.service").Order[];
    getAllAdminOrders(req: Request): import("./orders.service").Order[];
}
