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
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const products_service_1 = require("../products/products.service");
let OrdersService = class OrdersService {
    constructor(productsService) {
        this.productsService = productsService;
        this.logger = new common_1.Logger('OrdersService');
        this.orders = [];
    }
    createOrder(createOrderDto, user) {
        this.logger.log(`[6. SERVICE] OrdersService.createOrder() executing business logic & price calculation`);
        const orderItems = [];
        let grandTotal = 0;
        for (const item of createOrderDto.items) {
            try {
                const product = this.productsService.findById(item.productId);
                const subtotal = product.price * item.quantity;
                grandTotal += subtotal;
                orderItems.push({
                    productId: product.id,
                    title: product.title,
                    price: product.price,
                    quantity: item.quantity,
                    subtotal: subtotal,
                });
            }
            catch (err) {
                throw new common_1.BadRequestException(`Order failed: Product #${item.productId} is no longer available in inventory.`);
            }
        }
        const newOrder = {
            id: `ord_${Date.now()}`,
            orderNumber: `SZ-${Math.floor(100000 + Math.random() * 900000)}`,
            customerName: createOrderDto.fullName,
            userEmail: user?.email || 'guest@shopzone.com',
            address: createOrderDto.address,
            paymentMethod: createOrderDto.paymentMethod,
            items: orderItems,
            totalAmount: grandTotal,
            status: 'CONFIRMED',
            createdAt: new Date().toISOString(),
        };
        this.orders.push(newOrder);
        this.logger.log(`[6. SERVICE] OrdersService created order ${newOrder.orderNumber} for total Rs. ${grandTotal}`);
        return newOrder;
    }
    findAllOrders() {
        this.logger.log(`[6. SERVICE] OrdersService.findAllOrders() returning all store orders`);
        return this.orders;
    }
    findOrderById(orderNumber) {
        return this.orders.find((o) => o.orderNumber === orderNumber || o.id === orderNumber);
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [products_service_1.ProductsService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map