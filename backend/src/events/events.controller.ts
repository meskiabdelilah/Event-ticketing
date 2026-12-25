import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { ParseObjectIdPipe } from '@nestjs/mongoose';
import { UpdateEventDto } from './dto/update-event.dto';
import { retry } from 'rxjs';

@Controller('events')
export class EventsController {
    constructor(private readonly eventService: EventsService){}
    @Post()
    createEvent(@Body()data: CreateEventDto){
        return this.eventService.createEvent(data)
    }

    @Get()
    findAll(){
        return this.eventService.findAll()
    }

    @Get("/:id")
    findById(@Param("id" , ParseObjectIdPipe)id :string) {
        return this.eventService.findById(id)
    }

    @Patch("/:id")
    updateEvent(@Param("id", ParseObjectIdPipe)id: string , @Body()data: UpdateEventDto ){
        return this.eventService.updateEvent(id, data, )
    }

    @Delete("/:id")
    deleteEvent(@Param("id", ParseObjectIdPipe)id: string,){
        return this.eventService.deleteEvent(id)
    }
}
