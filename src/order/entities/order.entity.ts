import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { OrderItem } from './order-item.entity';

@Schema()
export class Order extends Document {
  @Prop({ type: [{ type: Types.ObjectId, ref: 'OrderItem' }], required: true })
  items: Types.ObjectId[];

  @Prop({ required: true })
  status: string;

  @Prop({ required: true })
  totalPrice: number;
}

export const OrderSchema = SchemaFactory.createForClass(Order);