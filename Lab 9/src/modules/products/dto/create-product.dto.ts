import { IsNotEmpty, IsNumber, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty({ message: 'Product title is required' })
  @IsString({ message: 'Product title must be a string' })
  @MinLength(3, { message: 'Product title must be at least 3 characters' })
  title: string;

  @IsNotEmpty({ message: 'Product price is required' })
  @IsNumber({}, { message: 'Price must be a valid number' })
  @IsPositive({ message: 'Price must be greater than zero' })
  price: number;

  @IsNotEmpty({ message: 'Product description is required' })
  @IsString({ message: 'Description must be a string' })
  description: string;

  @IsNotEmpty({ message: 'Image URL is required' })
  @IsString({ message: 'Image URL must be a string' })
  imageUrl: string;

  @IsNotEmpty({ message: 'Category is required' })
  @IsString({ message: 'Category must be a string' })
  category: string;
}
