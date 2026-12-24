import { IsString, IsNotEmpty, IsNumber, IsInt, Min,} from 'class-validator';

export class CreateTicketCategoryDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsInt()
  @Min(1)
  capacity: number;

}