import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { ProductService } from '../product/product.service';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<Order>,
    @InjectModel(OrderItem.name) private orderItemModel: Model<OrderItem>,
    private productService: ProductService,
  ) {}

  async create(dto: CreateOrderDto): Promise<Order> {
    let totalPrice = 0;
    const orderItems: any[] = [];

    for (const item of dto.items) {
      const product = await this.productService.findOne(item.productId);
      if (!product) throw new BadRequestException('Invalid productId');

      const itemTotal = product.price * item.quantity;
      totalPrice += itemTotal;

      const orderItem = new this.orderItemModel({
        productId: item.productId,
        quantity: item.quantity,
      });
      const savedItem = await orderItem.save();
      orderItems.push(savedItem._id);

      // Update stock
      product.stock -= item.quantity;
      if (product.stock < 0) product.stock = 0;
      await product.save();
    }

    const order = new this.orderModel({
      items: orderItems,
      status: dto.status,
      totalPrice,
    });

    return order.save();
  }
}