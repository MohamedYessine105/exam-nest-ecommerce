// src/guards/stock.guard.ts
import { CanActivate, ExecutionContext, Injectable, BadRequestException } from '@nestjs/common';
import { ProductService } from '../product/product.service';

@Injectable()
export class StockGuard implements CanActivate {
  constructor(private productService: ProductService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const items = request.body.items;

    for (const item of items) {
      const product = await this.productService.findOne(item.productId);
      if (!product || product.stock < item.quantity) {
        throw new BadRequestException({
          message: 'Hors stock',
          error: 'Forbidden',
          statusCode: 400,
        });
      }
    }
    return true;
  }
}