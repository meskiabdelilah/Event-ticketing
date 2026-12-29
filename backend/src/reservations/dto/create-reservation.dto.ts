import { IsMongoId, IsInt, Min } from 'class-validator';

export class CreateReservationDto {
  @IsMongoId()
  eventId: string;

  @IsMongoId()
  ticketCategoryId: string;

  @IsInt()
  @Min(1)
  quantity: number;
}