import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Trip, TripDocument } from '../schemas/trip.schema';
import { TripItem, TripItemDocument } from '../schemas/trip-item.schema';
import { CreateTripDto, UpdateTripDto } from './dto/trip.dto';

@Injectable()
export class TripsService {
  constructor(
    @InjectModel(Trip.name) private tripModel: Model<TripDocument>,
    @InjectModel(TripItem.name) private tripItemModel: Model<TripItemDocument>,
  ) {}

  async create(dto: CreateTripDto, userId: string) {
    const userObjectId = new Types.ObjectId(userId);
    const trip = await this.tripModel.create({
      title: dto.title,
      description: dto.description || '',
      startDate: dto.startDate,
      endDate: dto.endDate,
      owner: userObjectId,
      members: [{ user: userObjectId, role: 'owner' }],
    });

    return this.tripModel
      .findById(trip._id)
      .populate('owner', 'name email')
      .populate('members.user', 'name email');
  }

  async findAll(userId: string): Promise<any[]> {
    const userObjectId = new Types.ObjectId(userId);
    const trips = await this.tripModel
      .find({
        $or: [
          { owner: userObjectId },
          { owner: userId },
          { 'members.user': userObjectId },
          { 'members.user': userId },
        ],
      })
      .populate('owner', 'name email')
      .populate('members.user', 'name email')
      .sort({ startDate: 1 });

    const tripsWithCosts = await Promise.all(
      trips.map(async (trip) => {
        const items = await this.tripItemModel.find({ trip: trip._id });
        const totalCost = items.reduce(
          (sum, item) => sum + (item.cost?.amount || 0),
          0,
        );
        const tripObj = trip.toJSON();
        return { ...tripObj, totalCost };
      }),
    );

    return tripsWithCosts;
  }

  async findOne(tripDoc: TripDocument) {
    await tripDoc.populate('owner', 'name email');
    await tripDoc.populate('members.user', 'name email');

    const items = await this.tripItemModel
      .find({ trip: tripDoc._id })
      .populate('createdBy', 'name email')
      .sort({ date: 1, time: 1 });

    const totalCost = items.reduce(
      (sum, item) => sum + (item.cost?.amount || 0),
      0,
    );

    const timelineMap: Record<string, { date: string; items: any[]; dayCost: number }> = {};
    items.forEach((item) => {
      const dateKey = new Date(item.date).toISOString().split('T')[0];
      if (!timelineMap[dateKey]) {
        timelineMap[dateKey] = { date: dateKey, items: [], dayCost: 0 };
      }
      timelineMap[dateKey].items.push(item.toJSON ? item.toJSON() : item);
      timelineMap[dateKey].dayCost += item.cost?.amount || 0;
    });

    const timeline = Object.values(timelineMap).sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    );

    const itemsJson = items.map(item => item.toJSON ? item.toJSON() : item);

    return {
      ...tripDoc.toJSON(),
      items: itemsJson,
      timeline,
      totalCost,
    };
  }

  async update(tripDoc: TripDocument, dto: UpdateTripDto) {
    if (dto.title !== undefined) tripDoc.title = dto.title;
    if (dto.description !== undefined) tripDoc.description = dto.description;
    if (dto.startDate !== undefined) tripDoc.startDate = new Date(dto.startDate);
    if (dto.endDate !== undefined) tripDoc.endDate = new Date(dto.endDate);

    await tripDoc.save();
    await tripDoc.populate('owner', 'name email');
    await tripDoc.populate('members.user', 'name email');

    return tripDoc;
  }

  async remove(tripDoc: TripDocument) {
    await this.tripItemModel.deleteMany({ trip: tripDoc._id });
    await this.tripModel.findByIdAndDelete(tripDoc._id);
    return { message: 'Reise erfolgreich gelöscht' };
  }
}
