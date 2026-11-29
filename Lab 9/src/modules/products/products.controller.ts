import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  UseGuards,
  UsePipes,
  ValidationPipe,
  Logger,
  Req,
} from '@nestjs/common';
import { ProductsService, Product } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { ParseIdPipe } from '../../common/pipes/parse-id.pipe';
import { AuthGuard } from '../../common/guards/auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Request } from 'express';

/**
 * 5. CONTROLLER: Fifth stage in NestJS Request Lifecycle.
 * Responsible for handling incoming HTTP requests and returning responses to the client.
 */
@Controller('api/products')
export class ProductsController {
  private readonly logger = new Logger('ProductsController');

  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getAllProducts(
    @Query('search') search: string,
    @Req() req: Request,
  ): Product[] {
    const stepInfo = `[5. CONTROLLER] ProductsController.getAllProducts() invoked with search="${search || ''}"`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.productsService.findAll(search);
  }

  @Get(':id')
  getProductById(
    @Param('id', ParseIdPipe) id: number,
    @Req() req: Request,
  ): Product {
    const stepInfo = `[5. CONTROLLER] ProductsController.getProductById() handling request for ID=${id}`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.productsService.findById(id);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  createProduct(
    @Body() createProductDto: CreateProductDto,
    @Req() req: Request,
  ): Product {
    const stepInfo = `[5. CONTROLLER] ProductsController.createProduct() called by authorized admin user`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.productsService.create(createProductDto);
  }
}
