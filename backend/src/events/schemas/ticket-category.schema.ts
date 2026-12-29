import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema()
export class TicketCategory {
  declare _id: Types.ObjectId
  
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({ required: true, min: 1 })
  capacity: number;

  @Prop({ required: true, min: 0 })
  availableStock: number;
}

export const TicketCategorySchema = SchemaFactory.createForClass(TicketCategory);