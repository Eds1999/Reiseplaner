import {
  Controller,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { MembersService } from './members.service';
import { AddMemberDto } from './dto/member.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TripAccessGuard } from '../guards/trip-access.guard';
import { TripRole } from '../decorators/trip-role.decorator';

@Controller('trips/:id/members')
@UseGuards(JwtAuthGuard, TripAccessGuard)
export class MembersController {
  constructor(private membersService: MembersService) {}

  @Post()
  @TripRole('owner')
  addMember(@Body() dto: AddMemberDto, @Request() req: any) {
    return this.membersService.addMember(req.trip, dto.email);
  }

  @Delete(':memberId')
  @TripRole('owner')
  removeMember(@Param('memberId') memberId: string, @Request() req: any) {
    return this.membersService.removeMember(req.trip, memberId);
  }
}
