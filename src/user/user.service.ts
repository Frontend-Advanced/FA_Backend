import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Role } from 'src/auth/model';

const prisma = new PrismaClient();

@Injectable()
export class UserService {
  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }

  async findById(userId: string) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException(`User with id: ${userId} not found`);

    const { password, ...safeUser } = user;
    return safeUser;
  }

  async create(data: { email: string; password: string; name: string }) {
    return prisma.user.create({ data });
  }

  async changeRole(data: { userId: string; role: Role }) {
    const validUser = await prisma.user.findUnique({
      where: { id: data.userId },
    });
    if (!validUser)
      throw new NotFoundException(`User with id: ${data.userId} not found`);
    const user = await prisma.user.update({
      where: { id: data.userId },
      data: { role: data.role },
    });
    const { password, ...safeUser } = user;
    return safeUser;
  }

  async findAllUsers() {
    return prisma.user.findMany({
      select: {
        id: true,
        name: true,
        createdAt: true,
        updatedAt: true,
        email: true,
        role: true,
      },
    });
  }

  async deleteUser(id: string) {
    const validUser = await prisma.user.findUnique({ where: { id } });
    if (!validUser)
      throw new NotFoundException(`User with id: ${id} not found`);
    return prisma.user.delete({ where: { id }, select: { id: true } });
  }
}
