import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MembersController } from './members.controller';
import { MembersService } from './members.service';
import { Trip, TripSchema } from '../schemas/trip.schema';
import { User, UserSchema } from '../schemas/user.schema';
import { TripAccessGuard } from '../guards/trip-access.guard';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Trip.name, schema: TripSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [MembersController],
  providers: [MembersService, TripAccessGuard],
})
export class MembersModule {}
