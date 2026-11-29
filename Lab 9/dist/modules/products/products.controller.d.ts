import { ProductsService, Product } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { Request } from 'express';
export declare class ProductsController {
    private readonly productsService;
    private readonly logger;
    constructor(productsService: ProductsService);
    getAllProducts(search: string, req: Request): Product[];
    getProductById(id: number, req: Request): Product;
    createProduct(createProductDto: CreateProductDto, req: Request): Product;
}
