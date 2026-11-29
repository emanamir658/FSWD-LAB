export declare enum PaymentMethod {
    COD = "Cash on Delivery",
    CARD = "Credit / Debit Card"
}
export declare class OrderItemDto {
    productId: number;
    quantity: number;
}
export declare class CreateOrderDto {
    fullName: string;
    address: string;
    paymentMethod: PaymentMethod;
    items: OrderItemDto[];
}
