import { SetMetadata } from '@nestjs/common';
import { TRIP_ROLE_KEY } from '../guards/trip-access.guard';

export const TripRole = (role: 'owner' | 'member' | 'any') =>
  SetMetadata(TRIP_ROLE_KEY, role);
