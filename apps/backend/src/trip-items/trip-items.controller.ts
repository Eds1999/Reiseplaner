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
import { TripItemsService } from './trip-items.service';
import { CreateTripItemDto, UpdateTripItemDto } from './dto/trip-item.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TripAccessGuard } from '../guards/trip-access.guard';
import { TripRole } from '../decorators/trip-role.decorator';

@Controller('trips/:tripId/items')
@UseGuards(JwtAuthGuard, TripAccessGuard)
@TripRole('any')
export class TripItemsController {
  constructor(private tripItemsService: TripItemsService) {}

  @Post()
  create(
    @Param('tripId') tripId: string,
    @Body() dto: CreateTripItemDto,
    @Request() req: any,
  ) {
    return this.tripItemsService.create(tripId, dto, req.user._id.toString());
  }

  @Get()
  findAll(@Param('tripId') tripId: string) {
    return this.tripItemsService.findAll(tripId);
  }

  @Put(':itemId')
  update(
    @Param('tripId') tripId: string,
    @Param('itemId') itemId: string,
    @Body() dto: UpdateTripItemDto,
  ) {
    return this.tripItemsService.update(tripId, itemId, dto);
  }

  @Delete(':itemId')
  remove(
    @Param('tripId') tripId: string,
    @Param('itemId') itemId: string,
  ) {
    return this.tripItemsService.remove(tripId, itemId);
  }
}
