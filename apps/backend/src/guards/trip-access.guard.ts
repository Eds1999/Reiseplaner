import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Trip, TripDocument } from '../schemas/trip.schema';

export const TRIP_ROLE_KEY = 'tripRole';

@Injectable()
export class TripAccessGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    @InjectModel(Trip.name) private tripModel: Model<TripDocument>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRole =
      this.reflector.get<string>(TRIP_ROLE_KEY, context.getHandler()) || 'any';

    const request = context.switchToHttp().getRequest();
    const tripId = request.params.tripId || request.params.id;

    if (!tripId) {
      throw new BadRequestException('Trip-ID fehlt');
    }

    const trip = await this.tripModel.findById(tripId);
    if (!trip) {
      throw new NotFoundException('Reise nicht gefunden');
    }

    const userId = request.user._id.toString();
    const isOwner = trip.owner.toString() === userId;
    const isMember = trip.members.some(
      (m) => m.user.toString() === userId,
    );

    if (!isOwner && !isMember) {
      throw new ForbiddenException('Zugriff verweigert');
    }

    if (requiredRole === 'owner' && !isOwner) {
      throw new ForbiddenException(
        'Nur der Ersteller darf diese Aktion ausführen',
      );
    }

    request.trip = trip;
    request.userRole = isOwner ? 'owner' : 'member';
    return true;
  }
}
