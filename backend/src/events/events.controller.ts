import { Body, Controller, Get, Post } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';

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
}
