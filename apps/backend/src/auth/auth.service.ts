import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User, UserDocument } from '../schemas/user.schema';
import { RegisterDto, LoginDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
  ) {}

  private generateToken(userId: string): string {
    return this.jwtService.sign({ userId });
  }

  async register(dto: RegisterDto) {
    const existing = await this.userModel.findOne({ email: dto.email.toLowerCase() });
    if (existing) {
      throw new BadRequestException('Ein Konto mit dieser E-Mail existiert bereits');
    }

    const user = await this.userModel.create({
      name: dto.name,
      email: dto.email.toLowerCase(),
      password: dto.password,
    });

    const token = this.generateToken(user._id.toString());
    return { user: user.toJSON(), token };
  }

  async login(dto: LoginDto) {
    const user = await this.userModel.findOne({ email: dto.email.toLowerCase() });
    if (!user) {
      throw new UnauthorizedException('Ungültige E-Mail oder Passwort');
    }

    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Ungültige E-Mail oder Passwort');
    }

    const token = this.generateToken(user._id.toString());
    return { user: user.toJSON(), token };
  }

  async getMe(userId: string) {
    const user = await this.userModel.findById(userId);
    return { user: user?.toJSON() };
  }
}
