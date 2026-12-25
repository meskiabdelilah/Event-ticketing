import { Body, Controller, Post } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';

@Controller('events')
export class EventsController {
    constructor(private readonly eventService: EventsService){}
    @Post()
    CreateEvent(@Body()data: CreateEventDto){
        return this.eventService.createEvent(data)
    }
}
