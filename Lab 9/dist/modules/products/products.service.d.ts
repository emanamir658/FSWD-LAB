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
export declare class ProductsService {
    private readonly logger;
    private products;
    findAll(query?: string): Product[];
    findById(id: number): Product;
    create(createProductDto: CreateProductDto): Product;
}
