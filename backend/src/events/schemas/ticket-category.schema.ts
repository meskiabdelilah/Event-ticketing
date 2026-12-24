import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class TicketCategory {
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