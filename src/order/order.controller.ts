import { Controller, Post, Body, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { StockGuard } from '../guards/stock.guard';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @UseGuards(StockGuard)
  create(@Body() dto: CreateOrderDto) {
    return this.orderService.create(dto);
  }
}