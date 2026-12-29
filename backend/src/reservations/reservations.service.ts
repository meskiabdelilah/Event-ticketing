import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Reservation } from './schemas/reservation.schema';
import { Model } from 'mongoose';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { Event } from '../events/schemas/event.schema';

@Injectable()
export class ReservationsService {
  constructor(
    @InjectModel(Reservation.name)
    private ReservationsModule: Model<Reservation>,
    @InjectModel(Event.name) private EventsModule: Model<Event>,
  ) {}

  async createReservation(data: CreateReservationDto) {
    const event = await this.EventsModule.findById(data.eventId);
    if (!event) {
      throw new HttpException('Event not found', HttpStatus.NOT_FOUND);
    }

    const findTicket = event.ticketCategories.find(
      (ticket) => ticket._id.toString() === data.ticketCategoryId,
    );
    if (!findTicket) {
      throw new HttpException(
        'Ticket category not found in this event',
        HttpStatus.NOT_FOUND,
      );
    }

    if (findTicket.availableStock < data.quantity) {
      throw new HttpException(
        'Insufficient available stock',
        HttpStatus.CONFLICT,
      );
    }

    const result = await this.EventsModule.updateOne(
      {
        _id: data.eventId,
        ticketCategories: {
          $elemMatch: {
            _id: data.ticketCategoryId,
            availableStock: { $gte: data.quantity },
          },
        },
      },
      {
        $inc: {
          'ticketCategories.$.availableStock': -data.quantity,
        },
      },
    );

    if (result.modifiedCount === 0) {
      throw new HttpException(
        'Insufficient available stock',
        HttpStatus.CONFLICT,
      );
    }
  }
}
