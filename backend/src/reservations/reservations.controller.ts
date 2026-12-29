import { Body, Controller, Post } from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';

@Controller('reservations')
export class ReservationsController {
  constructor(
    private readonly reservationsService: ReservationsService
  ) {}

  @Post()
  create(@Body() data: CreateReservationDto) {
    return this.reservationsService.createReservation(data);
  }
}