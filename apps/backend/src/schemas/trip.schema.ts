import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type MemberRole = 'owner' | 'member';

@Schema({ _id: true })
export class TripMember {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: Types.ObjectId;

  @Prop({ type: String, enum: ['owner', 'member'], default: 'member' })
  role: MemberRole;
}

export const TripMemberSchema = SchemaFactory.createForClass(TripMember);

export type TripDocument = Trip & Document;

@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Trip {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ default: '' })
  description: string;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  owner: Types.ObjectId;

  @Prop({ type: [TripMemberSchema], default: [] })
  members: TripMember[];
}

export const TripSchema = SchemaFactory.createForClass(Trip);

TripSchema.virtual('totalDays').get(function () {
  const diffTime = Math.abs(
    new Date(this.endDate).getTime() - new Date(this.startDate).getTime(),
  );
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
});
