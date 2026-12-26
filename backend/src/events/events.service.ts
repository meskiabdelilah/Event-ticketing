import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Event } from './schemas/event.schema';
import { UpdateEventDto } from './dto/update-event.dto';
import { QueryEventsDto } from './dto/query-events.dto';

type FilterType = {
  $or?: Record<string, RegExp>[];
  category?: string;
  startDate?: {
    $gte?: Date;
    $lte?: Date;
  };
};

@Injectable()
export class EventsService {
  constructor(@InjectModel(Event.name) private eventsModel: Model<Event>) {}
  async createEvent(data: CreateEventDto) {
    const startDate = new Date(data.startDate);
    const endDate = new Date(data.endDate);
    if (startDate >= endDate) {
      throw new HttpException(
        'End date must be after start date',
        HttpStatus.BAD_REQUEST,
      );
    }
    const eventTickets = data.ticketCategories;
    const ticketCategories = eventTickets.map((eventTicket) => {
      const ticket = { ...eventTicket, availableStock: eventTicket.capacity };
      return ticket;
    });
    const eventData = {
      ...data,
      ticketCategories: ticketCategories,
    };
    return this.eventsModel.create(eventData);
  }

  async findAll(queries: QueryEventsDto) {
    if (queries.from && queries.to) {
      if (new Date(queries.from) > new Date(queries.to)) {
        throw new HttpException(
          'from must be before or equal to to',
          HttpStatus.BAD_REQUEST,
        );
      }
    }
    const filter: FilterType = {};
    if (queries.search) {
      const regSearch = new RegExp(queries.search, 'i');
      filter.$or = [{ title: regSearch }, { category: regSearch }];
    }

    if (queries.category) {
      filter.category = queries.category;
    }

    if (queries.from || queries.to) {
      filter.startDate = {};
      if (queries.from) {
        filter.startDate.$gte = new Date(queries.from);
      }
      if (queries.to) {
        filter.startDate.$lte = new Date(queries.to);
      }
    }

    const page = queries.page;
    const limit = queries.limit;
    const skip = (page - 1) * limit;

    const events = await this.eventsModel
      .find(filter)
      .sort({ _id: 1 })
      .skip(skip)
      .limit(limit);
    const total = await this.eventsModel.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    return {
      data: events,
      page: page,
      limit: limit,
      total: total,
      totalPages: totalPages,
    };
  }

  async findById(id: string) {
    const event = await this.eventsModel.findById(id);
    if (!event) {
      throw new HttpException('event not found', HttpStatus.NOT_FOUND);
    }
    return event;
  }

  async updateEvent(id: string, data: UpdateEventDto) {
    const event = await this.eventsModel.findById(id);
    if (!event) {
      throw new HttpException('event nout foun ', HttpStatus.NOT_FOUND);
    }

    const startDate = new Date(data.startDate ?? event.startDate);
    const endDate = new Date(data.endDate ?? event.endDate);

    if (startDate >= endDate) {
      throw new HttpException(
        'End date must be after start date',
        HttpStatus.BAD_REQUEST,
      );
    }

    return await this.eventsModel.findByIdAndUpdate(id, data, {
      runValidators: true,
      returnDocument: 'after',
    });
  }

  async deleteEvent(id: string) {
    const event = await this.eventsModel.findById(id);
    if (!event) {
      throw new HttpException('event nout foun ', HttpStatus.NOT_FOUND);
    }

    const deleteEvnet = await this.eventsModel.findByIdAndDelete(id);
    return {
      data: deleteEvnet,
      message: 'deleted successfully ',
    };
  }
}
