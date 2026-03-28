import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { TripItem, TripItemDocument } from '../schemas/trip-item.schema';
import { CreateTripItemDto, UpdateTripItemDto } from './dto/trip-item.dto';

@Injectable()
export class TripItemsService {
  constructor(
    @InjectModel(TripItem.name)
    private tripItemModel: Model<TripItemDocument>,
  ) {}

  async create(tripId: string, dto: CreateTripItemDto, userId: string) {
    const item = await this.tripItemModel.create({
      trip: new Types.ObjectId(tripId),
      type: dto.type,
      title: dto.title,
      date: dto.date,
      time: dto.time || '00:00',
      description: dto.description || '',
      cost: dto.cost || { amount: 0, currency: 'EUR' },
      details: dto.details || {},
      createdBy: new Types.ObjectId(userId),
    });

    return this.tripItemModel
      .findById(item._id)
      .populate('createdBy', 'name email');
  }

  async findAll(tripId: string) {
    return this.tripItemModel
      .find({ trip: new Types.ObjectId(tripId) })
      .populate('createdBy', 'name email')
      .sort({ date: 1, time: 1 });
  }

  async update(tripId: string, itemId: string, dto: UpdateTripItemDto) {
    const item = await this.tripItemModel.findOne({
      _id: new Types.ObjectId(itemId),
      trip: new Types.ObjectId(tripId),
    });

    if (!item) {
      throw new NotFoundException('Baustein nicht gefunden');
    }

    if (dto.type !== undefined) item.type = dto.type as any;
    if (dto.title !== undefined) item.title = dto.title;
    if (dto.date !== undefined) item.date = new Date(dto.date);
    if (dto.time !== undefined) item.time = dto.time;
    if (dto.description !== undefined) item.description = dto.description;
    if (dto.cost !== undefined) item.cost = dto.cost as any;
    if (dto.details !== undefined) item.details = dto.details;

    await item.save();
    return this.tripItemModel
      .findById(item._id)
      .populate('createdBy', 'name email');
  }

  async remove(tripId: string, itemId: string) {
    const item = await this.tripItemModel.findOneAndDelete({
      _id: new Types.ObjectId(itemId),
      trip: new Types.ObjectId(tripId),
    });

    if (!item) {
      throw new NotFoundException('Baustein nicht gefunden');
    }

    return { message: 'Baustein erfolgreich gelöscht' };
  }
}
