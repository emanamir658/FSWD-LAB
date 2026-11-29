import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { ProductsService } from '../products/products.service';

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  userEmail?: string;
  address: string;
  paymentMethod: string;
  items: {
    productId: number;
    title: string;
    price: number;
    quantity: number;
    subtotal: number;
  }[];
  totalAmount: number;
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPED';
  createdAt: string;
}

@Injectable()
export class OrdersService {
  private readonly logger = new Logger('OrdersService');
  private orders: Order[] = [];

  constructor(private readonly productsService: ProductsService) {}

  createOrder(createOrderDto: CreateOrderDto, user?: any): Order {
    this.logger.log(`[6. SERVICE] OrdersService.createOrder() executing business logic & price calculation`);

    const orderItems: Order['items'] = [];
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
      } catch (err) {
        throw new BadRequestException(
          `Order failed: Product #${item.productId} is no longer available in inventory.`,
        );
      }
    }

    const newOrder: Order = {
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

  findAllOrders(): Order[] {
    this.logger.log(`[6. SERVICE] OrdersService.findAllOrders() returning all store orders`);
    return this.orders;
  }

  findOrderById(orderNumber: string): Order | undefined {
    return this.orders.find((o) => o.orderNumber === orderNumber || o.id === orderNumber);
  }
}
