import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { ParseObjectIdPipe } from '@nestjs/mongoose';
import { UpdateEventDto } from './dto/update-event.dto';

@Controller('events')
export class EventsController {
    constructor(private readonly eventService: EventsService){}
    @Post()
    createEvent(@Body()data: CreateEventDto){
        return this.eventService.createEvent(data)
    }

    @Get()
    findAll(@Query() queries: Partial<{search: string ,category: string, page: string, limit: number}>){
        return this.eventService.findAll(queries)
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
