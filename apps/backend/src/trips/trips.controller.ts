import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { TripsService } from './trips.service';
import { CreateTripDto, UpdateTripDto } from './dto/trip.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TripAccessGuard } from '../guards/trip-access.guard';
import { TripRole } from '../decorators/trip-role.decorator';

@Controller('trips')
@UseGuards(JwtAuthGuard)
export class TripsController {
  constructor(private tripsService: TripsService) {}

  @Post()
  async create(@Body() dto: CreateTripDto, @Request() req: any): Promise<any> {
    return this.tripsService.create(dto, req.user._id.toString());
  }

  @Get()
  findAll(@Request() req: any) {
    return this.tripsService.findAll(req.user._id.toString());
  }

  @Get(':id')
  @TripRole('any')
  @UseGuards(TripAccessGuard)
  findOne(@Request() req: any) {
    return this.tripsService.findOne(req.trip);
  }

  @Put(':id')
  @TripRole('owner')
  @UseGuards(TripAccessGuard)
  update(@Body() dto: UpdateTripDto, @Request() req: any) {
    return this.tripsService.update(req.trip, dto);
  }

  @Delete(':id')
  @TripRole('owner')
  @UseGuards(TripAccessGuard)
  remove(@Request() req: any) {
    return this.tripsService.remove(req.trip);
  }
}
