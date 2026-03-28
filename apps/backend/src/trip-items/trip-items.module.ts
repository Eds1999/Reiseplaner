import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TripItemsController } from './trip-items.controller';
import { TripItemsService } from './trip-items.service';
import { TripItem, TripItemSchema } from '../schemas/trip-item.schema';
import { Trip, TripSchema } from '../schemas/trip.schema';
import { TripAccessGuard } from '../guards/trip-access.guard';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: TripItem.name, schema: TripItemSchema },
      { name: Trip.name, schema: TripSchema },
    ]),
  ],
  controllers: [TripItemsController],
  providers: [TripItemsService, TripAccessGuard],
})
export class TripItemsModule {}
