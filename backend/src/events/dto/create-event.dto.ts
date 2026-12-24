import { ArrayNotEmpty, IsArray, IsDateString, IsNotEmpty, IsString, ValidateNested } from "class-validator";
import { CreateTicketCategoryDto } from "./create-ticket-category.dto";
import { Type } from 'class-transformer';

export class CreateEventDto {
    @IsString()
    @IsNotEmpty()
    title: string

    @IsString()
    @IsNotEmpty()
    category: string

    @IsDateString()
    startDate: string

    @IsDateString()
    endDate: string
    
    @IsArray()
    @ArrayNotEmpty()
    @ValidateNested({each: true})
    @Type(()=> CreateTicketCategoryDto)
    
    ticketCategories: CreateTicketCategoryDto[]

}   