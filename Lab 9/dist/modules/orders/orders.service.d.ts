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
export declare class OrdersService {
    private readonly productsService;
    private readonly logger;
    private orders;
    constructor(productsService: ProductsService);
    createOrder(createOrderDto: CreateOrderDto, user?: any): Order;
    findAllOrders(): Order[];
    findOrderById(orderNumber: string): Order | undefined;
}
