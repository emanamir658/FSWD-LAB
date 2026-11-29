import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
  MinLength,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum PaymentMethod {
  COD = 'Cash on Delivery',
  CARD = 'Credit / Debit Card',
}

export class OrderItemDto {
  @IsNotEmpty({ message: 'Product ID is required' })
  @IsInt({ message: 'Product ID must be an integer' })
  @IsPositive({ message: 'Product ID must be positive' })
  productId: number;

  @IsNotEmpty({ message: 'Quantity is required' })
  @IsInt({ message: 'Quantity must be an integer' })
  @IsPositive({ message: 'Quantity must be at least 1' })
  quantity: number;
}

export class CreateOrderDto {
  @IsNotEmpty({ message: 'Customer name is required' })
  @IsString({ message: 'Customer name must be a string' })
  @MinLength(3, { message: 'Customer name must be at least 3 characters' })
  fullName: string;

  @IsNotEmpty({ message: 'Delivery address is required' })
  @IsString({ message: 'Address must be a string' })
  @MinLength(5, { message: 'Address must be at least 5 characters' })
  address: string;

  @IsNotEmpty({ message: 'Payment method is required' })
  @IsEnum(PaymentMethod, {
    message: 'Payment method must be "Cash on Delivery" or "Credit / Debit Card"',
  })
  paymentMethod: PaymentMethod;

  @IsArray({ message: 'Cart items must be an array' })
  @ArrayMinSize(1, { message: 'Your shopping cart cannot be empty to place an order' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}
