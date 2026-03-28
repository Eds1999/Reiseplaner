import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { TripsModule } from './trips/trips.module';
import { TripItemsModule } from './trip-items/trip-items.module';
import { MembersModule } from './members/members.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGODB_URI', 'mongodb://localhost:27017/reiseplaner'),
        retryAttempts: 3,
        retryDelay: 2000,
      }),
    }),
    AuthModule,
    TripsModule,
    TripItemsModule,
    MembersModule,
  ],
})
export class AppModule {}
