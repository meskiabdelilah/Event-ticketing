import { Module } from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import { ReservationsController } from './reservations.controller';
import {
  Reservation,
  ReservationSchema,
} from './schemas/reservation.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { EventsModule } from '../events/events.module';


@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Reservation.name,
        schema: ReservationSchema,
      }
    ]),
    EventsModule,
  ],
  providers: [ReservationsService],
  controllers: [ReservationsController],
})
export class ReservationsModule {}
