import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Trip, TripDocument } from '../schemas/trip.schema';
import { User, UserDocument } from '../schemas/user.schema';

@Injectable()
export class MembersService {
  constructor(
    @InjectModel(Trip.name) private tripModel: Model<TripDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async addMember(tripDoc: TripDocument, email: string) {
    const userToAdd = await this.userModel.findOne({
      email: email.toLowerCase(),
    });
    if (!userToAdd) {
      throw new NotFoundException('Kein Nutzer mit dieser E-Mail gefunden');
    }

    const alreadyMember = tripDoc.members.some(
      (m) => m.user.toString() === userToAdd._id.toString(),
    );
    if (alreadyMember) {
      throw new BadRequestException(
        'Nutzer ist bereits Teilnehmer dieser Reise',
      );
    }

    tripDoc.members.push({ user: userToAdd._id, role: 'member' } as any);
    await tripDoc.save();
    await tripDoc.populate('members.user', 'name email');

    return tripDoc;
  }

  async removeMember(tripDoc: TripDocument, memberId: string) {
    if (tripDoc.owner.toString() === memberId) {
      throw new BadRequestException(
        'Der Ersteller kann nicht entfernt werden',
      );
    }

    const memberIndex = tripDoc.members.findIndex(
      (m) => m.user.toString() === memberId,
    );
    if (memberIndex === -1) {
      throw new NotFoundException('Teilnehmer nicht gefunden');
    }

    tripDoc.members.splice(memberIndex, 1);
    await tripDoc.save();
    await tripDoc.populate('members.user', 'name email');

    return tripDoc;
  }
}
