import { BadRequestException, HttpException, HttpStatus, Injectable, Param } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Event } from './schemas/event.schema';
import { eventNames } from 'process';
import { UpdateEventDto } from './dto/update-event.dto';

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
        return  await this.eventsModel.find()
    }

    async findById(id: string) {
        const event =  await this.eventsModel.findById(id) 
        if (!event) {
            throw new HttpException("event not found",HttpStatus.NOT_FOUND)
        }
        return event
    }

    async updateEvent(id: string, data: UpdateEventDto){
        const event = await this.eventsModel.findById(id)
        if (!event) {
            throw new HttpException("event nout foun ",HttpStatus.NOT_FOUND )
        }

        return await this.eventsModel.findByIdAndUpdate(id,data,{runValidators:true,returnDocument:"after"})
    }
        
    async deleteEvent(id: string){
        const event = await this.eventsModel.findById(id)
        if (!event) {
            throw new HttpException("event nout foun ",HttpStatus.NOT_FOUND )
        }

        const deleteEvnet = await this.eventsModel.findByIdAndDelete(id)
        return {
            data: deleteEvnet,
            message: "deleted successfully "
        }
    }
}
