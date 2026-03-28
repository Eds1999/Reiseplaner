import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types, Schema as MongooseSchema } from 'mongoose';

export type TripItemType =
  | 'flight'
  | 'accommodation'
  | 'activity'
  | 'restaurant'
  | 'note';

@Schema({ _id: false })
export class ItemCost {
  @Prop({ type: Number, default: 0, min: 0 })
  amount: number;

  @Prop({ type: String, default: 'EUR' })
  currency: string;
}

export const ItemCostSchema = SchemaFactory.createForClass(ItemCost);

export type TripItemDocument = TripItem & Document;

@Schema({ timestamps: true })
export class TripItem {
  @Prop({ type: Types.ObjectId, ref: 'Trip', required: true, index: true })
  trip: Types.ObjectId;

  @Prop({
    required: true,
    enum: ['flight', 'accommodation', 'activity', 'restaurant', 'note'],
  })
  type: TripItemType;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ default: '00:00' })
  time: string;

  @Prop({ default: '' })
  description: string;

  @Prop({ type: ItemCostSchema, default: () => ({ amount: 0, currency: 'EUR' }) })
  cost: ItemCost;

  @Prop({ type: MongooseSchema.Types.Mixed, default: {} })
  details: Record<string, any>;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;
}

export const TripItemSchema = SchemaFactory.createForClass(TripItem);

TripItemSchema.index({ trip: 1, date: 1, time: 1 });
