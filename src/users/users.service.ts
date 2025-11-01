import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<User[]> {
    return await this.prisma.user.findMany({
      include: { tenant: true }, // opcional: para ver datos del tenant
    });
  }

  async findOne(id: number): Promise<User | null> {
    return await this.prisma.user.findUnique({
      where: { id },
      include: { tenant: true }, // opcional
    });
  }

  async create(data: CreateUserDto): Promise<User> {
    // Prevent duplicate emails
    const existing = await this.prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existing) {
      throw new ConflictException('Email already in use');
    }

    try {
      return await this.prisma.user.create({ data });
    } catch (error: any) {
      console.error('Prisma create user error:', error);
      // If Prisma reports a unique constraint violation for some reason, convert it to a Conflict
      if (error?.code === 'P2002') {
        throw new ConflictException('Unique constraint failed');
      }
      throw error;
    }
  }

  async update(id: number, data: UpdateUserDto): Promise<User> {
    return await this.prisma.user.update({
      where: { id },
      data,
    });
  }

  async remove(id: number): Promise<User> {
    return await this.prisma.user.delete({
      where: { id },
    });
  }
}
