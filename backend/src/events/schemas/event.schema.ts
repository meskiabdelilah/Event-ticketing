import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { TicketCategory, TicketCategorySchema } from "./ticket-category.schema";

@Schema({timestamps:true})
export class Event {
    @Prop({required: true})
    title: string

    @Prop({required: true})
    category: string

    @Prop({required: true})
    startDate :Date

    @Prop({required: true})
    endDate :Date

    @Prop({type: [TicketCategorySchema], required: true})
    ticketCategories: TicketCategory[]
}   


export const EventSchema = SchemaFactory.createForClass(Event);