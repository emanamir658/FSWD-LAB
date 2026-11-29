import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
  stock: number;
}

@Injectable()
export class ProductsService {
  private readonly logger = new Logger('ProductsService');

  private products: Product[] = [
    {
      id: 1,
      title: 'Wireless Headphones',
      price: 4500,
      description: 'High-fidelity audio with active noise cancellation and 40h battery life.',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      category: 'Audio',
      stock: 25,
    },
    {
      id: 2,
      title: 'Classic Watch',
      price: 3200,
      description: 'Timeless luxury analog watch with genuine leather strap.',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      category: 'Accessories',
      stock: 18,
    },
    {
      id: 3,
      title: 'Sport Shoes',
      price: 5000,
      description: 'Lightweight breathable sneakers engineered for running and athletics.',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      category: 'Footwear',
      stock: 30,
    },
    {
      id: 4,
      title: 'Digital Camera',
      price: 8500,
      description: 'Compact 4K high-resolution sensor with optical zoom for content creators.',
      imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500',
      category: 'Electronics',
      stock: 12,
    },
  ];

  findAll(query?: string): Product[] {
    this.logger.log(`[6. SERVICE] ProductsService.findAll() executing business logic`);
    if (query) {
      const q = query.toLowerCase();
      return this.products.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }
    return this.products;
  }

  findById(id: number): Product {
    this.logger.log(`[6. SERVICE] ProductsService.findById(${id}) looking up product`);
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} was not found in ShopZone catalogue.`);
    }
    return product;
  }

  create(createProductDto: CreateProductDto): Product {
    this.logger.log(`[6. SERVICE] ProductsService.create() adding new product: "${createProductDto.title}"`);
    const newProduct: Product = {
      id: this.products.length > 0 ? Math.max(...this.products.map((p) => p.id)) + 1 : 1,
      ...createProductDto,
      stock: 50,
    };
    this.products.push(newProduct);
    return newProduct;
  }
}
