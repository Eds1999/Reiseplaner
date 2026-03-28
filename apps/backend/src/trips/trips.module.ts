import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TripsController } from './trips.controller';
import { TripsService } from './trips.service';
import { Trip, TripSchema } from '../schemas/trip.schema';
import { TripItem, TripItemSchema } from '../schemas/trip-item.schema';
import { TripAccessGuard } from '../guards/trip-access.guard';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Trip.name, schema: TripSchema },
      { name: TripItem.name, schema: TripItemSchema },
    ]),
  ],
  controllers: [TripsController],
  providers: [TripsService, TripAccessGuard],
  exports: [MongooseModule],
})
export class TripsModule {}
