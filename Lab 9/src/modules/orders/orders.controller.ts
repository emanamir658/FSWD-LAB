import {
  Controller,
  Post,
  Get,
  Body,
  UsePipes,
  ValidationPipe,
  UseGuards,
  Req,
  Logger,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { AuthGuard } from '../../common/guards/auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Request } from 'express';

/**
 * 5. CONTROLLER: Orders Controller.
 * Manages order checkout and order history.
 */
@Controller('api/orders')
export class OrdersController {
  private readonly logger = new Logger('OrdersController');

  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  createOrder(
    @Body() createOrderDto: CreateOrderDto,
    @Req() req: Request,
  ) {
    const stepInfo = `[5. CONTROLLER] OrdersController.createOrder() received validated order for ${createOrderDto.fullName} (${createOrderDto.items.length} items)`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.ordersService.createOrder(createOrderDto, req.user);
  }

  @Get('secure-history')
  @UseGuards(AuthGuard)
  getSecureOrderHistory(
    @CurrentUser() user: any,
    @Req() req: Request,
  ) {
    const stepInfo = `[5. CONTROLLER] OrdersController.getSecureOrderHistory() authorized via AuthGuard for ${user.email}`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.ordersService.findAllOrders();
  }

  @Get('admin/all')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  getAllAdminOrders(@Req() req: Request) {
    const stepInfo = `[5. CONTROLLER] OrdersController.getAllAdminOrders() authorized via AuthGuard & RolesGuard`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.ordersService.findAllOrders();
  }
}
