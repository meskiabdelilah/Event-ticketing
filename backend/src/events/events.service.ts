import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Event } from './schemas/event.schema';

@Injectable()
export class EventsService {
    constructor(@InjectModel(Event.name) private eventsModel: Model<Event>){}
   async createEvent(data: CreateEventDto){

        const startDate = new Date(data.startDate)
        const endDate   = new Date(data.endDate)
        if (startDate >=  endDate) {
            throw new BadRequestException("End date must be after start date");
        }
        const eventTickets = data.ticketCategories;
        const ticketCategories = eventTickets.map(eventTicket => {
            const ticket = {...eventTicket, availableStock: eventTicket.capacity}
            return ticket
        })
        const eventData = {
            ...data, ticketCategories: ticketCategories
        }
        return this.eventsModel.create(eventData)
    }

    async findAll() {
        return this.eventsModel.find()
    }
}
