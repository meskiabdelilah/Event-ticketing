import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types, Schema as MongooseSchema } from 'mongoose';
import { Event } from '../../events/schemas/event.schema';

export enum ReservationStatus {
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
}

@Schema({ timestamps: true })
export class Reservation {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Event.name,
    required: true,
  })
  eventId: Types.ObjectId;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    required: true,
  })
  ticketCategoryId: Types.ObjectId;

  @Prop({ required: true, min: 1 })
  quantity: number;

  @Prop({
    enum: ReservationStatus,
    default: ReservationStatus.CONFIRMED,
    required: true,
  })
  status: ReservationStatus;
}

export const ReservationSchema =
  SchemaFactory.createForClass(Reservation);